# Pebbles Hovers

A mobile-friendly online store with inventory tracking, order management, and a private staff dashboard. Built from the e-commerce website development proposal: browse by category, search, cart, checkout, stock movements, and low-stock alerts.

## Run locally

```bash
npm install
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Staff login: `admin@pebbleshovers.com` / `Admin123!`

## What is included

- Storefront: home, categories, product pages, search, cart, checkout, order confirmation, contact
- Payments for this first version: pay on delivery/collection and bank transfer
- Admin dashboard: products, categories, incoming stock, orders, reports, customer messages
- Stock updates when an order is confirmed; stock is restored if the order is cancelled after confirmation
- Low-stock alerts on the admin overview

## Notes

- Product prices are stored in kobo and shown in naira
- Change the store name, bank details, and admin password in `src/lib/constants.ts` and `.env` before sharing publicly
