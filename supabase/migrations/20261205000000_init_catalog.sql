-- Bicycles2U: initial schema (replaces Shopify as the source of truth).
--
-- Access model
--   * anon / authenticated: may READ listed bikes (active or sold) and their images. Nothing else.
--   * service_role (server routes and scripts only): all writes, orders, payments.
--   * Photos live in the public `bike-images` bucket. Uploads go straight from the
--     browser using signed upload URLs minted by a server route, so no file bytes
--     pass through a Vercel function.

------------------------------------------------------------------------------
-- Types
------------------------------------------------------------------------------

create type public.bike_status as enum ('draft', 'active', 'sold', 'archived');

create type public.payment_status as enum ('pending', 'paid', 'expired', 'refunded', 'failed');

-- What a Stripe payment is for. Online payment stays off until switched on
-- (STRIPE_CHECKOUT_ENABLED env var + per-bike `purchasable`).
create type public.payment_kind as enum ('bike', 'bike_deposit', 'service', 'other');

------------------------------------------------------------------------------
-- Bikes
------------------------------------------------------------------------------

create table public.bikes (
  id                      uuid primary key default gen_random_uuid(),
  handle                  text not null unique check (handle ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title                   text not null,
  vendor                  text,                    -- brand, e.g. Cervelo
  model_year              smallint check (model_year between 1950 and 2100),
  product_type            text,                    -- e.g. Road Bike, Triathlon Bike
  description             text not null default '',
  description_html        text not null default '',
  condition_notes         text,

  -- Structured specs. The upload flow fills these; `tags` is derived from them.
  category                text check (category in ('triathlon', 'tt', 'race', 'endurance', 'gravel', 'aero', 'road')),
  frame_material          text check (frame_material in ('carbon', 'aluminum', 'titanium', 'steel')),
  groupset                text check (groupset in ('di2', 'etap', 'eps', 'mechanical')),
  groupset_name           text,                    -- free text, e.g. Ultegra R8170
  brake_type              text check (brake_type in ('disc-brakes', 'rim-brakes')),
  frame_size_cm           numeric(4,1) check (frame_size_cm > 0),
  weight_kg               numeric(4,2) check (weight_kg > 0),
  wheelset                text,

  -- Kept so the existing shop filters, size filter and compare feature work unchanged.
  tags                    text[] not null default '{}',

  price_cents             integer not null check (price_cents >= 0),
  compare_at_price_cents  integer check (compare_at_price_cents >= 0),
  currency                char(3) not null default 'AUD',

  status                  public.bike_status not null default 'draft',
  is_featured             boolean not null default false,
  purchasable             boolean not null default false,  -- per-bike Stripe opt-in

  -- SEO overrides; the site falls back to title / description when null.
  seo_title               text,
  seo_description         text,

  shopify_id              text unique,             -- provenance from the Shopify export
  created_at              timestamptz not null default now(),
  updated_at              timestamptz not null default now(),
  published_at            timestamptz,
  sold_at                 timestamptz
);

create index bikes_status_published_idx on public.bikes (status, published_at desc);
create index bikes_featured_idx         on public.bikes (is_featured) where is_featured;
create index bikes_tags_idx             on public.bikes using gin (tags);

------------------------------------------------------------------------------
-- Bike images
------------------------------------------------------------------------------

create table public.bike_images (
  id            uuid primary key default gen_random_uuid(),
  bike_id       uuid not null references public.bikes(id) on delete cascade,
  storage_path  text not null unique,      -- largest copy, inside the bike-images bucket
  -- Smaller copies made in the browser at upload time, keyed by width:
  --   {"480": "<path>", "960": "<path>", "1600": "<path>"}
  -- The site serves these directly, so Vercel image optimisation is not needed.
  variants      jsonb not null default '{}'::jsonb check (jsonb_typeof(variants) = 'object'),
  alt           text,
  width         integer check (width > 0),
  height        integer check (height > 0),
  blur_data_url text,                      -- tiny placeholder shown while loading
  position      integer not null default 0,
  created_at    timestamptz not null default now(),
  unique (bike_id, position) deferrable initially deferred   -- lets the admin reorder in one transaction
);

create index bike_images_bike_idx on public.bike_images (bike_id, position);

------------------------------------------------------------------------------
-- Payments (Stripe). Service role only.
------------------------------------------------------------------------------

create table public.payments (
  id                          uuid primary key default gen_random_uuid(),
  kind                        public.payment_kind not null,
  bike_id                     uuid references public.bikes(id) on delete set null,
  description                 text not null,         -- line item shown in Checkout
  amount_cents                integer not null check (amount_cents > 0),
  currency                    char(3) not null default 'AUD',
  status                      public.payment_status not null default 'pending',
  stripe_checkout_session_id  text unique,
  stripe_payment_intent_id    text unique,
  customer_email              text,
  customer_name               text,
  customer_phone              text,
  metadata                    jsonb not null default '{}'::jsonb,
  created_at                  timestamptz not null default now(),
  updated_at                  timestamptz not null default now(),
  paid_at                     timestamptz,
  check (kind not in ('bike', 'bike_deposit') or bike_id is not null)
);

create index payments_bike_idx   on public.payments (bike_id);
create index payments_status_idx on public.payments (status, created_at desc);

-- Each Stripe webhook event is recorded once, so retried deliveries are ignored.
create table public.stripe_events (
  id            text primary key,          -- Stripe event id (evt_...)
  type          text not null,
  payload       jsonb not null,
  received_at   timestamptz not null default now(),
  processed_at  timestamptz
);

------------------------------------------------------------------------------
-- updated_at trigger
------------------------------------------------------------------------------

create or replace function public.set_updated_at() returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger bikes_set_updated_at
  before update on public.bikes
  for each row execute function public.set_updated_at();

create trigger payments_set_updated_at
  before update on public.payments
  for each row execute function public.set_updated_at();

------------------------------------------------------------------------------
-- Row level security
------------------------------------------------------------------------------

alter table public.bikes         enable row level security;
alter table public.bike_images   enable row level security;
alter table public.payments      enable row level security;
alter table public.stripe_events enable row level security;

create policy "Public can read listed bikes"
  on public.bikes for select
  to anon, authenticated
  using (status in ('active', 'sold'));

create policy "Public can read images of listed bikes"
  on public.bike_images for select
  to anon, authenticated
  using (exists (
    select 1 from public.bikes b
    where b.id = bike_images.bike_id
      and b.status in ('active', 'sold')
  ));

-- payments and stripe_events have no policies: only the service role can use them.

------------------------------------------------------------------------------
-- Storage
------------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'bike-images',
  'bike-images',
  true,
  10485760, -- 10 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do nothing;
