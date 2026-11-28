# Production setup checklist

## Required environment variables

- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY (server only; never prefix with NEXT_PUBLIC)
- RAZORPAY_KEY_ID
- RAZORPAY_KEY_SECRET (server only)
- NEXT_PUBLIC_WHATSAPP_NUMBER (country code + number, digits only)
- RAZORPAY_WEBHOOK_SECRET (configure before enabling webhooks)

After setting variables in Vercel Project → Settings → Environment Variables, redeploy.

## Razorpay

1. Create/activate a Razorpay account and complete its KYC.
2. Use Test Mode keys first.
3. Set the webhook URL to https://YOUR-DOMAIN/api/payments/webhook and subscribe to payment.captured and payment.failed.
4. Set the same webhook secret in Vercel as RAZORPAY_WEBHOOK_SECRET.
5. Test successful, failed, duplicate and delayed webhook events before switching to Live Mode.

Never place secret keys in NEXT_PUBLIC variables or in source control.

## Supabase Phone OTP

Enable Phone provider and configure a supported SMS provider in Supabase Authentication. Test OTP delivery to your own number. SMS delivery depends on provider configuration, country rules and billing.

## Before accepting real orders

Run the SQL in supabase/schema.sql, seed real products and photos, set shipping/refund/privacy policies, test order creation and payment end-to-end, and restrict admin access to a verified allow-listed email. This repository does not automatically configure third-party accounts or certify production readiness.
