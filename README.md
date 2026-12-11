# JIANLIN — Premium Tumbler Storefront

A Traditional Chinese premium-style storefront prototype for insulated bottles and tumblers.

## Included
- Responsive landing page and product catalogue
- Category filters
- Shopping cart with quantity controls and browser localStorage
- Checkout form with client-side validation
- Demo-only order summary (no payment processing, no server-side order storage)
- GitHub Pages deployment workflow

## Preview
After enabling GitHub Pages with **GitHub Actions** as the build/deployment source, the site will be available at:

https://linwuyen.github.io/Jianlin/

## Local preview
Open `index.html` in a browser, or run a local static server:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Before accepting real orders
This repository currently contains a front-end prototype. Do not use it to collect real customer information or accept payments yet.

A production launch still requires:
1. A backend API and database for products, inventory, customers, and orders.
2. A payment provider integration (e.g. ECPay or NewebPay) with server-side payment creation and callback signature verification. Never put merchant secrets in browser JavaScript.
3. Server-side validation of prices, stock, shipping, and order totals.
4. Shipping / logistics integration and order notifications.
5. Privacy policy, terms of service, return/refund policy, and secure handling of personal data.
6. Real product photography and verified specifications (capacity, materials, insulation performance, care instructions, warranty).
7. Configure a secure backend host and environment secrets before enabling real checkout.

## Product data
The product names, prices, descriptions, and imagery are demonstration content in `app.js`. Replace them with verified product information before launch.
