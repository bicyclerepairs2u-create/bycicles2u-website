# Architecture

The site is a single Next.js app on Vercel. It doesn't have its own database yet: bikes live in Shopify, and every form ends as an email to the shop's Gmail.

```
Visitor ──► Next.js on Vercel ──► Shopify Storefront API   (read bikes)
                │
                ├──► /api/contact, /api/enquire, /api/sell-bike ──► Gmail (nodemailer)
                │
Sam (admin) ──► /admin/upload-bike ──► /api/admin/* ──► Shopify Admin API (create bike, upload photos)
```

## Pages

| Route | File | Notes |
| --- | --- | --- |
| `/` | `app/page.tsx` | Client page made of the sections in `components/home/` |
| `/shop` | `app/shop/page.tsx` | Server component. Fetches up to 50 products from Shopify on each request (no cache). Filtering runs in the browser (`components/shop/shop-filters.tsx`). |
| `/shop/[handle]` | `app/shop/[handle]/page.tsx` | Bike detail page with its own metadata. Buying is **enquire only**: the Enquire button posts to `/api/enquire`. |
| `/bike-fit` | `app/bike-fit/page.tsx` | Bike fitting packages and prices, in `components/tools/bike-fit.tsx`. |
| `/bike-sizing` | `app/bike-sizing/page.tsx` | Frame size calculator. Size bands are in `lib/bike-sizes.ts`. |
| `/first-bike` | `app/first-bike/page.tsx` | Buying guide content |
| `/sell-bike` | `app/sell-bike/page.tsx` | Form for people selling a bike to the shop |
| `/tos` | `app/tos/page.tsx` | Terms of service, in `components/legal/terms-of-service.tsx`. |
| `/warranty` | `app/warranty/page.tsx` | Second-hand bike warranty, in `components/legal/warranty.tsx`. |
| `/admin/login`, `/admin/upload-bike` | `app/admin/` | Password-protected bike upload |

## API routes

| Route | Does | Auth |
| --- | --- | --- |
| `POST /api/contact` | Service booking or general enquiry email, with optional photos | Public |
| `POST /api/enquire` | Enquiry about a specific bike | Public |
| `POST /api/sell-bike` | "Sell your bike" submission with photos | Public |
| `GET /api/products/featured` | Products tagged `featured`, for the home page carousel | Public |
| `POST/DELETE /api/admin/auth` | Admin log in and log out | Password |
| `POST /api/admin/upload-image` | Uploads photos to Shopify staged uploads | Admin session |
| `POST /api/admin/upload-bike` | Creates, prices and publishes a Shopify product | Admin session |

Public form photos are limited to 4.5 MB each by Vercel's request size limit (`lib/server/form-uploads.ts`). The browser shrinks them first with `lib/compress-image.ts`.

## Bike data and tags

Shopify is the catalogue. The shop's filters, size filter, "featured" flag and compare feature all read **product tags**: category, frame material, groupset, brakes, `frame-54cm`, `size-m`, `featured`. They also read `Weight: 7.2kg` from the description. The admin upload form generates these through `lib/shopify/tag-generator.ts`. [SHOPIFY-PRODUCT-SETUP.md](SHOPIFY-PRODUCT-SETUP.md) explains the tags for anyone editing products directly in Shopify.

`lib/shopify/` has two clients:

- `index.ts`: Storefront API (public token) for reading products, plus cart helpers that only `components/providers/cart-provider.tsx` uses. The cart UI stays mounted but there's no add-to-cart button, because buying is enquire only.
- `admin.ts`: Admin API for the upload flow. `token-manager.ts` gets and caches an access token with the OAuth client-credentials grant, using `SHOPIFY_CLIENT_ID` and `SHOPIFY_CLIENT_SECRET`.

## Admin login

`/admin/login` checks `ADMIN_PASSWORD` and sets an `admin_session` cookie: an issue time plus an HMAC-SHA256 signature using `ADMIN_SESSION_SECRET`, valid for 24 hours. `middleware.ts` redirects anyone without a valid cookie away from `/admin/*`. The admin API routes check the cookie again with `verifyAdminSession()`. All of this is in `lib/server/admin-session.ts`.

There is one shared password and no user accounts. The planned Supabase move replaces this with Supabase Auth.

## Email

`lib/server/mailer.ts` creates a Gmail SMTP transport from `GMAIL_USER` and `GMAIL_APP_PASSWORD`. Each form route builds its own HTML email and sends it to `GMAIL_USER`.

- `/api/enquire` waits for its emails. It also sends the customer a confirmation, and returns an error if sending fails.
- `/api/contact` and `/api/sell-bike` reply "received" first and send the email afterwards. A Gmail failure, such as a revoked app password, is only logged in Vercel. The visitor still sees success and the shop gets nothing, so check the Vercel function logs if enquiries stop arriving.

## SEO

- **Site URL:** `lib/site.ts` reads `NEXT_PUBLIC_SITE_URL` (or Vercel's production domain). It is fixed when the site is built, so redeploy after changing it. Business name, address and phone for SEO also live there.
- **Metadata:** `app/layout.tsx` sets the title template (`%s | Bicycles2U`) and site-wide defaults. Each page calls `pageMetadata()` from `lib/site.ts` for its title, description, canonical URL and share image. Bike pages build theirs from the Shopify product.
- **Share images:** `public/og/*.jpg`, made by `npx tsx scripts/generate-og-images.tsx` (edit the copy at the top of that file). Bike pages share the bike's main photo.
- **Structured data:** `components/seo/json-ld.tsx`. Every page carries a `BicycleStore` (address, phone). Bike pages add a `Product` (price, used condition, in stock or sold) and breadcrumbs.
- **Crawlers:** `app/robots.ts` allows search and AI crawlers and blocks `/admin` and `/api`. `app/sitemap.ts` lists all pages and bikes, refreshed hourly. `app/llms.txt/route.ts` serves a plain-text summary and the current bikes for AI assistants. The admin area is also `noindex`.

## Styling

Tailwind v4 (`app/globals.css`) and MUI components are used side by side. Most page sections are MUI with `sx` props. The look is documented in [DESIGN.md](../DESIGN.md).
