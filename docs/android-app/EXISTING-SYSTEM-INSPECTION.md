# TKC Existing Website & Backend — Inspection Notes

**Repository:** `thekingocollection/thekingocollection`  
**Default branch inspected:** `main`  
**Inspection date:** 2026-12-01  
**Working branch:** `feature/tkc-shopping-android-phase1`

## Confirmed from repository files

- Next.js 15 / React 19 / TypeScript application.
- Supabase JS SDK dependency and browser/server client helpers.
- Existing `/studio` admin area with Supabase email/password sign-in and server-side admin API checks.
- Existing customer phone OTP login screen; OTP depends on Supabase Phone Auth and an SMS provider being configured.
- Existing catalogue API reads active products from Supabase.
- Existing order creation API validates products and derives base prices from the database, but is currently a guest-style order endpoint and does not attach a verified customer/retailer account role.
- Existing customer order lookup uses authenticated phone identity.
- Affiliate application/profile and click tracking routes exist.
- Razorpay SDK dependency, signature verification route and webhook route exist.
- The `POST /api/payments/session` route explicitly returns HTTP 501 and says payments are not enabled. Therefore payment checkout must be treated as disabled until the complete order-creation, verification and webhook path is tested.
- `.env.example` documents public Supabase URL/anon key and server-only service-role/Razorpay secrets as placeholders. No secret values were read or copied.

## Base SQL file inspected

The checked-in `supabase/schema.sql` defines base `products` and `orders` tables and enables RLS on those tables. The visible base products definition does not include `cost_price`, while the current admin product API and order API reference `cost_price`. This is a schema/code compatibility issue to reconcile before relying on margin or retailer pricing.

The inspected base SQL does not define the new role, retailer, reseller, partner, pricing, ledger, shipment or payout model. There may be additional SQL or live database objects not visible from the files inspected; do not assume they do not exist until the full Supabase schema is inspected.

## Not verified

- Live Supabase project URL, live schema, RLS policies, Auth providers, storage buckets or production data.
- Vercel environment variable values, deployment state or current production build.
- Razorpay dashboard configuration, webhook registration or live/test mode.
- Courier provider credentials and serviceability.
- Existing database tables beyond the inspected base schema.

The live Supabase project cannot be inspected from repository source alone. Do not request or commit service-role keys, Razorpay secrets, OTP secrets or customer data. Use secure provider connection or user-side dashboard verification when needed.

## Architectural decisions for Android

- Keep the existing Next.js admin panel; extend it rather than replacing it.
- Add the native Android client under `android/` in this repository unless a separate repository is explicitly chosen later.
- Reuse the existing Supabase project only after live schema and Auth/RLS verification.
- Keep all privileged actions behind authenticated server routes / Edge Functions.
- Never put the Supabase service-role key or Razorpay secret in the Android app.
- Introduce server-verified roles and retailer-specific permissions.
- Model retailer order delivery and payment choices explicitly:
  - `direct_to_customer` / `to_retailer_shop`
  - `retailer_collects` / `online_to_tkc`
- Preserve retailer attribution, price snapshots, order status history and auditable ledger entries.

## Next inspection tasks

1. Inspect every SQL file and current live Supabase schema.
2. Reconcile products/orders schema with current API usage.
3. Map existing affiliate tables and admin capabilities.
4. Confirm Supabase phone Auth and email/password admin settings.
5. Map payment order creation, verification and webhook flow end-to-end.
6. Design additive migrations and tests before applying any production schema changes.
