# TKC Shopping Android — Phase 1 UI/UX Specification

**Project:** The Kingo Collection (TKC)  
**App name:** TKC Shopping  
**Tagline:** Gifts That Tell Your Story.  
**Platform:** Native Android (Kotlin + Jetpack Compose)  
**Initial app language:** English  
**Visual direction:** Premium 3D-inspired luxury; lightweight motion, not heavy real-time 3D  
**Branch:** `feature/tkc-shopping-android-phase1`

## 1. Product goals

Build one Android app for four approved account types:
1. Customer — browse, customize, purchase and track gifts.
2. Reseller — share TKC products, place customer orders and view approved commission statements.
3. Retail shopkeeper — sell without holding inventory; place an order for one or more pieces only after receiving a customer request.
4. Business partner — submit an application and use only the commercial tools enabled by an approved agreement.

The existing Next.js website and its Supabase project remain the intended shared source of truth. Do not create a second product/order database for Android.

## 2. Brand tokens

| Token | Value | Usage |
|---|---|---|
| Pure white | `#FFFFFF` | Main surfaces |
| Luxury gold | `#C9A227` | Primary accents, selected states |
| Ivory cream | `#FFF7EA` | Soft panels and backgrounds |
| Burgundy | `#7A1F3D` | Premium emphasis |
| Charcoal | `#242424` | Primary text |
| Muted | `#746F68` | Secondary text |

Typography: Playfair Display-like serif for editorial headlines; Inter/Roboto-style sans serif for body, controls and prices. Android must bundle or use robust fallbacks; never make layout depend on a remote font.

## 3. Motion and 3D principles

- Use layered cards, restrained depth, soft shadows, subtle parallax and animated transitions.
- Use Rive/Lottie only for small, purposeful moments such as splash, add-to-cart and order success.
- Respect Android reduced-motion/accessibility settings and avoid continuous GPU-heavy effects.
- Keep product images sharp and fast-loading; product photography takes priority over decorative 3D.
- Target smooth interaction on entry-level Android devices.

## 4. App navigation

Customer bottom navigation: Home, Categories, Wishlist, Orders, Profile.

Business accounts use role-specific dashboards and menus after server-verified role resolution. A user may have more than one approved role; role switching must never grant permissions that the backend has not approved.

## 5. Screen inventory

### Shared / identity
1. Splash
2. Onboarding
3. Account type chooser
4. Login / registration (India +91 phone; OTP delivery depends on configured Supabase SMS provider)
5. Account verification / pending approval

### Customer
6. Home
7. Search
8. Categories
9. Product catalogue / filters / sorting
10. Product details
11. Gift customization form
12. Customization preview / confirmation
13. Wishlist
14. Cart
15. Address book
16. Delivery selection
17. Checkout / payment selection
18. Order confirmation
19. My orders
20. Order details / tracking
21. Reviews
22. Profile / support / settings

### Reseller
23. Reseller application and verification
24. Reseller dashboard
25. Shareable catalogue / product links
26. Create customer order
27. Commission statement / payout history
28. Reseller profile

### Retail shopkeeper — zero-stock model
29. Retailer application and shop verification
30. Retailer dashboard
31. Retailer catalogue and approved retailer prices
32. Customer order details
33. Delivery mode selector
34. Payment mode selector
35. Retailer order tracking
36. Retailer ledger / settlement history
37. Shop profile and addresses

### Business partner
38. Partner application
39. Application / agreement status
40. Partner dashboard (only after approval)
41. Partner statements / reports

The screen inventory is a design scope, not a claim that all screens are already implemented.

## 6. Retail shopkeeper business rules

- Zero stock: no advance inventory purchase is required to join or display the catalogue.
- Single-piece ordering: minimum quantity is 1; multi-piece orders are also supported.
- Delivery: (a) TKC ships directly to the end customer, or (b) TKC ships to the retailer's shop.
- Payment: (a) retailer collects from the customer and pays TKC, or (b) customer pays TKC online through the app.
- Retailer price and suggested customer selling price are separate, admin-controlled values.
- Show estimated gross margin only; final earnings are adjusted for shipping, discounts, payment charges, tax, returns and refunds.
- Retailer orders must carry the authenticated retailer ID and selected delivery/payment modes.
- Retailers can read only their own applications, orders, addresses and ledger entries.
- Do not label a retailer as approved or expose retailer pricing until the server confirms approval.
- Retailer-collection orders need a recorded collection status and retailer-to-TKC settlement status.
- Direct-to-customer shipments must retain the retailer attribution while protecting customer personal data from other retailers.

## 7. Phase 1 design deliverables

- Screen-by-screen interaction specification
- Navigation map and account-role entry flow
- Component and color token library
- Empty, loading, error, offline and pending-approval states
- Accessibility and low-end-device motion rules
- Retailer order journey and payment/delivery decision states
- English copy baseline

## 8. Phase 1 acceptance criteria

- Every screen has a defined purpose, entry point, primary action and error/empty state.
- Customer and business-role experiences are visibly distinct.
- Role access is described as server-authorized, not inferred from a client-side selector.
- Retailer can select exactly one item and either delivery mode and either payment mode.
- Price breakdown distinguishes TKC retailer price, customer selling price, estimated margin and extra charges.
- Designs use the TKC color tokens consistently.
- No screen claims payment, shipment, approval or payout success before backend confirmation.

## 9. Out of scope for Phase 1

- Live payment activation
- Real courier booking
- Live role approvals
- Real retailer/reseller payouts
- Production customer-photo storage
- Play Store release

These require backend schema, credentials, provider configuration and end-to-end testing in later phases.
