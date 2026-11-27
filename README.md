# The Kingo Collection

A responsive Next.js and TypeScript storefront starter for handmade and personalized gifts, styled in warm white, soft neutrals, and gold. The project includes a sample catalog, category filters, product detail pages, a browser-persisted cart, WhatsApp enquiry drafts, and a clearly marked browser-only admin demo.

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Set `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` to the store's number with country code and digits only (for example `919876543210`) so cart enquiries open in WhatsApp. Without it, an enquiry draft is still recorded in this browser and the page explains that WhatsApp is not configured.

## Included and current limitations

- Responsive storefront with sample gift catalog, category filtering, sorting, product detail pages, and personalization notes.
- Shopping cart retained in the current browser's local storage.
- WhatsApp enquiry flow. It creates a local draft and opens a prefilled WhatsApp message; the customer must send the message and the store must confirm the order. It does not collect payment or confirm inventory.
- Admin page at `/admin` to edit the catalog and update local enquiry-draft statuses. It has no authentication and changes are stored only in that browser. It is not a secure or shared live admin system.
- Sample products, descriptions, prices, and photos are demonstration content. Replace them before publishing.
- Online payments are **not implemented**. `app/api/payments/session` is an explicit unconfigured integration boundary and returns HTTP 501; it does not create a payment session or accept payment.

## Prepare a payment provider

Choose a provider that supports your business and region, then implement its server-side SDK in the payment route. Before enabling payment, verify prices and availability on the server from trusted catalog data, create provider sessions server-side, validate provider signatures, and handle payment webhooks idempotently. Never expose secret keys in `NEXT_PUBLIC_*` variables or trust a client-supplied total. Add provider credentials as Vercel Environment Variables and local `.env.local` values (never commit secrets). The `PAYMENT_PROVIDER`, `PAYMENT_PUBLIC_KEY`, and `PAYMENT_SECRET_KEY` entries in `.env.example` are configuration placeholders only; adding them does not enable payments. Add tested success, cancel, and webhook flows before presenting payment as available.

## Before operating a live store

This prototype uses local storage for products, cart, and enquiry drafts. It has no customer accounts, server-side persistence, authentication, inventory coordination, delivery/tax calculation, or secure order management. Replace it with a database and authenticated server-side admin/order APIs; add privacy, shipping, refund, and terms information; and test the complete checkout and support flow. Replace the sample contact and social details in the footer as well.

## Deploy to Vercel

1. Push this repository to GitHub and import it in Vercel.
2. Select the Next.js framework preset; Vercel detects the build command (`npm run build`) and output automatically.
3. Add `NEXT_PUBLIC_WHATSAPP_NUMBER` in the project's Environment Variables for the environments where WhatsApp enquiries should be enabled.
4. Deploy. The payment endpoint remains intentionally disabled until a provider is implemented.

Build locally with `npm run build`; run the TypeScript check with `npm run lint`.
