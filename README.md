# Vitolio AI Dropshipping Store (Beauty & Fitness)
Owner: Vitolio Vitolio
Contact: vitolio2025@gmail.com | +1 575-463-4841
Niche: Beauty & Fitness

## What this package contains
- A minimal Next.js storefront (`pages/index.js`) with seed products.
- Serverless API endpoints: `/api/products` and `/api/fulfill-order` (templates).
- `ai/agent.js`: AI worker template to run product discovery, description generation, and simple automation using OpenAI.
- `products.json`: Seed products selected from recent market trends (massage guns, resistance bands, LED masks, jade roller, serum) with citations in README.
- Deployment templates for Vercel and GitHub Actions.

## What I CANNOT do for you
I cannot create or log into third-party accounts (GitHub, Vercel, Stripe, supplier dashboards) or publish the site myself. For security and policy reasons I must not operate external accounts. However, this package is fully ready for you (or a developer) to deploy in minutes. Instructions below explain exactly how to go live and how to automate most tasks.

## Quick start (deploy to Vercel)
1. Install Node 18+ and npm.
2. Unzip this repo and run:
   ```
   npm install
   npm run dev
   ```
3. To deploy:
   - Create a GitHub repo, push the code.
   - Sign in to Vercel, import the GitHub repo.
   - Set Environment Variables in Vercel (see `.env.example` in this repo).
   - Deploy.

## Environment variables required
- CONTACT_NAME=Vitolio Vitolio
- CONTACT_EMAIL=vitolio2025@gmail.com
- CONTACT_PHONE=+15754634841
- OPENAI_API_KEY=sk-...
- SUPPLIER_API_KEY=...
- STRIPE_SECRET_KEY=sk_live_...
- ORDERS_WEBHOOK_SECRET=your_secret

## Market sources for selected products
The AI selected high-demand products from current market signals (Amazon best-sellers, industry publications). Sources: Amazon Best Sellers (Beauty, Sports & Outdoors), CJdropshipping blog, Vogue/Elle product roundups, Forbes/Men's Health gear guides. See `SOURCES.md` for links.

## Next steps I can do for you (choose any)
- Generate full GitHub Actions + Vercel deployment settings.
- Produce Zapier / Make recipes for supplier integration.
- Create ad copy, email flows, and 20 product descriptions.
- Walk you step-by-step through connecting Stripe and supplier APIs.


## Generated assets included
- generated_descriptions.json (20 SEO variants per product)
- ads.json (3 ad variations per product)
- zapier_make_recipes.md (automation recipes)
- stripe_setup.md (webhook & onboarding instructions)
- email_sequences.json & email_sequences.md (email copy and flows)
