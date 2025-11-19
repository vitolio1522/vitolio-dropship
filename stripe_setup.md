# Stripe Onboarding & Webhook Setup for Vitolio Store

1. Create a Stripe account (or log in) and complete business verification.
2. Go to Developers -> API keys -> Copy Publishable & Secret keys into Vercel secrets.
3. In Developers -> Webhooks -> Add endpoint: https://<YOUR_DOMAIN>/api/stripe-webhook
   - Select events: checkout.session.completed, payment_intent.succeeded, charge.refunded
   - Save the endpoint and copy the signing secret into ORDERS_WEBHOOK_SECRET or STRIPE_WEBHOOK_SECRET.
4. Implement server-side webhook handler to verify signature using `stripe.webhooks.constructEvent`. See Stripe docs. citeturn0search2turn0search8
5. Test using Stripe CLI: `stripe listen --forward-to localhost:3000/api/stripe-webhook` and trigger test events.
