# Zapier / Make Automation Recipes for Vitolio Store
Generated: 2025-11-19T19:05:01.389275Z
Purpose: Auto-fulfill orders and notify customers when orders placed and paid.

## Recipe A — Stripe -> Supplier (CJdropshipping) via Webhook (Zapier)
Trigger: Stripe event `checkout.session.completed` or `payment_intent.succeeded`.
Action 1: Format order data (line items, shipping address).
Action 2: POST to your store endpoint `/api/fulfill-order` with header `x-orders-secret: <ORDERS_WEBHOOK_SECRET>`.
Action 3: If supplier API available, POST to CJdropshipping `Create Order` endpoint with supplier API key (use HTTP action).
Action 4: Send email to customer with supplierOrderId and tracking (when received).

## Recipe B — Store Order -> Spocket (Make.com)
Trigger: New order in store (webhook from storefront or platform).
Action 1: Create order in Spocket via their dashboard API / manual order flow (Make supports HTTP module).
Action 2: Update order status in store via API.
Action 3: Send SMS via Twilio with tracking when supplier confirms shipment.

## Notes
- For CJdropshipping, use their Create Order endpoint (see developers.cjdropshipping.com). You may need to obtain a platformToken and follow their order creation flow. citeturn0search6
- Test in sandbox before going live.
