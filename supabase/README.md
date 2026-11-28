# Supabase setup

1. Create a Supabase project.
2. Open SQL Editor and run `schema.sql`.
3. In Project Settings → API copy the Project URL and anon/public key.
4. Put the URL and anon key in Vercel as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
5. Copy the service_role key to Vercel as `SUPABASE_SERVICE_ROLE_KEY`. Never expose it in client code or commit it.
6. Enable Phone Auth in Authentication → Providers → Phone and configure an SMS provider. OTP delivery may incur provider charges.
7. Add the first products in Supabase Table Editor → products. Use UUID IDs, unique slugs, price in INR, and active=true.

The SQL deliberately grants anonymous visitors read access only to active products. Orders are written by server routes using the service role key and must never be queried directly by an anonymous browser.
