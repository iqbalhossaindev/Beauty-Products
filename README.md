# AUREZA — Beauty Without Doubt.

Storefront **prototype** for https://aureza.com.bd. It is not production-ready.

## Run it
Open `index.html` in a browser, or run `python3 -m http.server 8000` in this folder and visit http://localhost:8000. No install needed.

## What works (browser-only demo)
Homepage, shop with search/filters/sorting, product pages with variants and stock limits, cart, wishlist, checkout (Cash on Delivery only), order tracking by order ID + phone (orders saved in your browser), info/policy pages, robots.txt, sitemap.xml, product structured data without ratings.

## What is deliberately not simulated
- Online payments (bKash, Nagad, Rocket): disabled until provider APIs are integrated.
- Emails, OTP, invoice PDFs: nothing is sent or generated. Account page is disabled.
- Reviews, ratings, authenticity: none shown. Authenticity appears only for products an admin verifies (`js/data.js` → `AUREZA_AUTHENTICITY`).
- WhatsApp/Facebook/Instagram: empty in `AUREZA_CONFIG` until real links exist.
- Coupons: none active; must be validated server-side.
- Product data is demo data and labelled so.

## Roadmap to the full platform (not built yet)
1. Next.js + TypeScript + Tailwind frontend; PostgreSQL via `backend/schema.sql` (starter, untested).
2. Server APIs: auth (hashed passwords, hashed OTPs, expiry, cooldown, attempt limits, rate limiting), orders with idempotency key, server-side price/stock/coupon validation.
3. Admin dashboard with roles (super admin, store manager, order manager, product manager, support) and audit log.
4. Invoices (PDF) from invoice@aureza.com.bd; OTP/security mail from accounts@aureza.com.bd; support@aureza.com.bd for enquiries. Only these three addresses.
5. Payment providers, courier integration, cloud image storage, backups, HTTPS + www redirect at hosting level.

Copy `backend/.env.example` for configuration. Only enable email after SPF, DKIM and DMARC are verified.

Policy texts in `info.html` are drafts and need professional review.
