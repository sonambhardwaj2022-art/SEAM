# SEAM — The Wardrobe OS for Professional Women

A responsive Next.js customer-experience MVP for SEAM: a premium workwear marketplace and wardrobe-management concept.

## Included
- Premium storefront with category filters, search, product quick view, sizes, wishlist and shopping bag.
- Digital wardrobe with seeded pieces, wear tracking, cost-per-wear estimates and wardrobe insights.
- AI capsule-builder interaction with an occasion brief and sample five-day outfit plan.
- Office Concierge service journeys.
- SEAM Services: lifetime fit, buy-back, Dress Passport, outfit protection and garment care.
- Seam Circle community landing experience.
- Responsive layouts for desktop, tablet and mobile.

## Run locally

Requirements: Node.js 18.17+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel
1. Create a GitHub repository and push this project.
2. Import the repository into Vercel.
3. Keep the framework preset as Next.js and deploy. No environment variables are required for the demo.

## Important implementation notes
This is a front-end functional MVP. Product, wardrobe and cart state are held in client-side React state and reset on refresh. Checkout, authentication, payments, fulfilment, customer support, real AI recommendations, image uploads and durable user data are integration-ready product surfaces, not connected production services. Before public commerce launch, connect a secure database (e.g. PostgreSQL/Supabase), authentication, payment provider, order management, image storage, transactional email and audited API routes. Do not use the demo checkout for real payments.

## Suggested production architecture
- Web: Next.js App Router + TypeScript
- Data: PostgreSQL with Prisma or Supabase
- Auth: Auth.js or Supabase Auth
- Media: S3-compatible object storage
- Payments: Razorpay / Stripe (based on operating geography)
- Commerce services: catalog, inventory, cart, orders, returns and subscriptions
- AI: structured wardrobe/product embeddings + recommendation service with user consent
- Observability: Vercel Analytics, error monitoring and audit logs

## Project structure
```
app/                 Next.js app entry and global styles
components/          Interactive SEAM application
lib/                 Product seed data and types
public/              Static assets
```
