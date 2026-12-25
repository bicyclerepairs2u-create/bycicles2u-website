# Handoff

Everything a new developer needs beyond the code: who owns what, how routine changes are made, what's broken or risky, and what's in progress. Read the [README](../README.md) and [ARCHITECTURE.md](ARCHITECTURE.md) first.

Last updated: 6 December 2026.

## Accounts and ownership

Items marked *to confirm* weren't checked when this was written. Fill them in before handing over.

| Service | Used for | Owner / login |
| --- | --- | --- |
| GitHub | Code. Remote `DashiellRussell/bycicles2u-website`; PRs have also come from the `bicyclerepairs2u-create` account. | *to confirm*: which repo is canonical, and who has admin |
| Vercel | Hosting, preview deployments, environment variables | *to confirm*: team, project name, production domain |
| Shopify | Bike catalogue (current), Storefront and Admin API apps | Sam's store, *to confirm* the staff accounts |
| Gmail `bicyclerepairs2u@gmail.com` | Sends and receives all form emails (app password) | Sam |
| Domain / DNS | *to confirm* | *to confirm* |
| Supabase | Planned replacement for Shopify | Will be created on Sam's account |
| Stripe | Planned, built but switched off | Will be Sam's account |

Secrets live only in Vercel environment variables and developers' `.env.local` files, never in git. When someone leaves the project, rotate `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, the Gmail app password and the Shopify app secret.

## Routine tasks

| Task | How |
| --- | --- |
| Add a bike | Log in at `/admin/login`, then use `/admin/upload-bike`. The form creates and publishes the Shopify product with the right tags. |
| Mark a bike sold or remove it | In Shopify admin, setting inventory to 0 keeps the bike listed with a "sold" badge. Archiving or unpublishing it removes it from the site. The shop reads Shopify live, so changes show on the next page load. |
| Feature a bike on the home page | Add the `featured` tag to the product in Shopify |
| Change bike fit prices | `components/tools/bike-fit.tsx`, `components/home/contact-section.tsx`, `components/tools/bike-sizing-form.tsx` (sizing consultation) and `app/llms.txt/route.ts` |
| Change service prices | `components/home/services-section.tsx`, `app/llms.txt/route.ts`, `components/home/contact-section.tsx`, and any prices quoted in `components/legal/terms-of-service.tsx` |
| Change warranty or terms | `components/legal/warranty.tsx` and `components/legal/terms-of-service.tsx`. The warranty periods are also in section 6 of the terms, `app/warranty/page.tsx`, `app/llms.txt/route.ts` and the share image. Update the "Last updated" date at the top of the terms. |
| Change contact details or hours | The phone number appears in several places: `components/layout/footer.tsx`, `components/home/contact-section.tsx`, `components/legal/terms-of-service.tsx`, `components/tools/sell-bike-form.tsx`, `app/shop/[handle]/enquire-button.tsx` and `app/api/enquire/route.ts`. Search for it and update every match. |
| Rotate the admin password | Change `ADMIN_PASSWORD` in Vercel and redeploy. Changing `ADMIN_SESSION_SECRET` also logs everyone out. |

## Known issues and risks

- **`ADMIN_SESSION_SECRET` must be set in Vercel (32+ characters) before `feat/site-update` is deployed.** The admin cookie is now signed with it, and without it admin login stops working. Before this change, the cookie wasn't signed at all and could be forged by anyone.
- **Contact and sell-a-bike emails can fail silently** (see ARCHITECTURE → Email).
- **Vercel image optimisation usage ran out last month.** Every `next/image` of a Shopify photo goes through Vercel's optimiser. The planned fix serves pre-sized photos directly and turns the optimiser off for them.
- **One shared admin password**, no per-person accounts or audit trail
- **Google Search Console isn't set up yet.** The site side is done (see ARCHITECTURE → SEO). Whoever controls the domain needs to verify it in Search Console (HTML tag method → put the token in `GOOGLE_SITE_VERIFICATION`, or DNS), then submit `/sitemap.xml`.
- **ESLint isn't installed**, so `npm run lint` fails until it's added
- **`scripts/` are one-off Shopify batch uploads** with hard-coded bike lists. They need `npx tsx`, and `dotenv` installed. Keep them for reference only; they become obsolete after the Supabase move.
- Unused Shopify cart code (`components/providers/cart-provider.tsx`, `components/shop/cart-drawer.tsx`) is still mounted in `app/layout.tsx`. It's left in place until the Supabase move replaces the shop's data layer.

## Work in progress

All finished work is on one branch, **`feat/site-update`**, as separate commits: signed admin sessions, code cleanup, docs, the warranty change, the Supabase schema migration, SEO and logo options ([docs/brand](brand/README.md)). Merge it to `main` to release it. Before deploying, set `ADMIN_SESSION_SECRET` and `NEXT_PUBLIC_SITE_URL` in Vercel.

The older branches `chore/repo-cleanup`, `fix/warranty-terms` and `feat/supabase-migration` are contained in it and can be deleted.

Not built yet: subscription servicing, the Shopify → Supabase data move, the new upload flow, moving photo resizing off Vercel, and the Stripe backend.

Decisions already made:

- Buying stays **enquire only**. Stripe is built in but stays off behind a `STRIPE_CHECKOUT_ENABLED` switch and a per-bike `purchasable` flag.
- The Supabase project belongs to Sam's account, so the business owns its data.

Planned next, in order: Shopify → Supabase migration, the new mobile-first bike upload flow, photo resizing moved off Vercel, SEO and Search Console, then the Stripe backend. Scope and hour estimates are in the quote doc shared with Sam.
