# Bicycles2U website

Website for Bicycles2U, a Sydney bike shop (Queens Park NSW) run by Sam. It sells premium second-hand road and triathlon bikes and offers servicing, repairs and custom builds.

The site shows the shop's bikes, takes enquiries and service bookings by email, and has a small admin area for uploading bikes.

**Read next:** [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) explains how it fits together. [docs/HANDOFF.md](docs/HANDOFF.md) covers accounts, routine tasks, known issues and work in progress.

## Stack

- Next.js 15 (App Router), React 19, TypeScript (strict)
- Tailwind CSS v4, MUI 7, and a few shadcn/ui components
- Shopify Storefront and Admin APIs for the bike catalogue (a move to Supabase is in progress, see HANDOFF)
- Nodemailer over Gmail for form emails
- Hosted on Vercel

## Quick start

Needs Node 20+ (developed on Node 22).

```bash
npm install                       # .npmrc sets legacy-peer-deps
cp .env.example .env.local        # then fill in the values below
npm run dev                       # http://localhost:3000
```

Without the Shopify variables, the site still runs and the shop shows an empty or "not configured" state. Forms only send email once the Gmail variables are set.

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server |
| `npm run build` | Production build (what Vercel runs) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint. ESLint isn't installed as a dependency yet, so install it first if you need linting. |

## Environment variables

All of these are in [.env.example](.env.example). Set the same ones in the Vercel project.

| Variable | Used for | Where to get it |
| --- | --- | --- |
| `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN` | Shop pages, admin upload | `your-store.myshopify.com` |
| `NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN` | Reading products for the shop | Shopify admin → Apps → Develop apps |
| `NEXT_PUBLIC_SHOPIFY_API_VERSION` | Shopify API version | e.g. `2024-10` |
| `SHOPIFY_CLIENT_ID` / `SHOPIFY_CLIENT_SECRET` | Admin bike upload (creates products) | Shopify Dev Dashboard app. Scopes: `write_products`, `read_products`, `write_files`, `read_files`, `read_publications` |
| `ADMIN_PASSWORD` | Admin login at `/admin/login` | Choose one |
| `ADMIN_SESSION_SECRET` | Signs the admin login cookie. **Required, 32+ random characters.** Login fails without it. | `openssl rand -hex 32` |
| `GMAIL_USER` | Sender and recipient of form emails | The shop's Gmail address |
| `NEXT_PUBLIC_SITE_URL` | Canonical links, sitemap, share images. Falls back to Vercel's production domain. | e.g. `https://www.bicycles2u.com.au` |
| `GOOGLE_SITE_VERIFICATION` | Optional. Search Console HTML-tag verification | Search Console → Settings → Ownership verification |
| `GMAIL_APP_PASSWORD` | Gmail SMTP | Google Account → Security → App passwords (needs 2-Step Verification) |

## Project layout

```
app/                    Routes (App Router)
  page.tsx              Home page
  shop/                 Bike listings and bike detail pages
  bike-fit/             Bike fitting packages and prices
  bike-sizing/          Frame size calculator
  first-bike/           First road bike buying guide
  sell-bike/            "Sell us your bike" form
  tos/                  Terms of service
  warranty/             Second-hand bike warranty
  admin/                Admin login and bike upload (password protected)
  api/                  Form handlers, featured bikes, admin endpoints
components/
  layout/               Navigation, footer, theme provider and toggle
  home/                 Home page sections (hero, featured, testimonials, brands, services, contact)
  shop/                 Product cards, grid, filters, compare and cart drawers
  tools/                Bike fit page, bike sizing form, sell-a-bike form, first bike guide
  legal/                Terms of service and warranty content
  admin/                Bike upload form, image picker, tag preview
  providers/            Cart and compare context providers
  ui/                   shadcn/ui primitives in use
lib/
  shopify/              Storefront client, Admin client, tag generator, OAuth token manager
  server/               Server-only helpers: admin session, mailer, upload limits
  site.ts               Site URL, business details, page metadata helper
  bike-sizes.ts         Frame size ↔ S/M/L definitions (sizing, filters, tags)
  compress-image.ts     In-browser photo resize before upload
scripts/                Share image generator, plus one-off Shopify upload scripts (run with npx tsx)
docs/                   Architecture, handoff and Shopify product setup guides
DESIGN.md               Visual design system (colours, type, components)
```

## Deploying

Vercel deploys from GitHub: normally `main` goes to production and other branches get preview deployments. Confirm the project settings (see HANDOFF). Environment variable changes need a redeploy to take effect.
