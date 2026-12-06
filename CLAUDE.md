# CLAUDE.md

Guidance for AI coding agents working in this repo.

Start with [README.md](README.md) (setup, env vars, layout), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) (how it works), and [docs/HANDOFF.md](docs/HANDOFF.md) (known issues, branches in progress, decisions). The visual design system is in [DESIGN.md](DESIGN.md).

## Commands

```bash
npm run dev      # localhost:3000
npm run build    # production build; run before opening a PR
npx tsc --noEmit # type check
```

## Conventions

- Next.js 15 App Router, React 19, TypeScript strict. Path alias `@/*` points at the repo root.
- Put components in the folder for their area: `components/layout`, `home`, `shop`, `tools`, `legal`, `admin`, `providers`. `components/ui` is only for shadcn/ui primitives that are actually used, so delete any you stop using.
- Server-only helpers go in `lib/server/`: admin session, mailer, upload limits. Don't copy auth or mail setup into routes.
- Every `/api/admin/*` route must call `verifyAdminSession()` from `lib/server/admin-session.ts`.
- Styling: MUI `sx` props and Tailwind v4 classes are both used. Follow the surrounding file. Colours and type are in DESIGN.md.
- Bike data currently comes from Shopify (`lib/shopify`). Filters, the featured flag and compare depend on product tags; see `docs/SHOPIFY-PRODUCT-SETUP.md`.
- Main branch is `main`. Use feature branches (`feat/…`, `fix/…`, `chore/…`).

## Business rules

- Bicycles2U sells premium road, triathlon and TT bikes only (no e-bikes). It also does servicing, repairs and custom builds.
- Buying is **enquire only**. Stripe may be built in, but stays off unless `STRIPE_CHECKOUT_ENABLED` is set.
- 167/171 Bronte Rd, Queens Park NSW 2022 · 0402 880 242 · bicyclerepairs2u@gmail.com · by appointment
