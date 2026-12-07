# Aman Engineers and Contractors (AEC): iron furniture store

A simple product catalogue for AEC's iron furniture (beds, shoe racks, shelves, tables).
Customers browse products, click **Buy now**, and fill in name, email and phone.
Each order request is saved to a **Google Sheet** and emailed to you.

- **Stack:** [Astro](https://astro.build) (static site, no server to manage) + plain CSS
- **Orders:** Google Apps Script web app → Google Sheet + email (free, no extra services)
- **Hosting:** Netlify, auto-deployed from GitHub

## Project layout

```
src/data/site.js          Contact details, plus text and categories for Retail and Industrial
src/data/policies.js      Contact, shipping, refund, terms and privacy pages
src/data/products.js      The product catalogue (edit to add/change products)
src/pages/index.astro     Opening page: choose Retail or Industrial
src/pages/retail.astro, industrial.astro   The two sections (both use components/Shop.astro)
src/pages/products/[slug].astro   Product detail page (one per product)
src/components/           ProductCard, OrderDialog (the Buy form)
src/styles/global.css     All styling (colours at the top)
public/images/products/   Product images (currently placeholders)
google-apps-script/Code.gs  The script that receives orders
```

## Run locally

Requires Node.js 24 (or 22.23+).

```bash
npm install
npm run dev
```

Open http://localhost:4321. Without `PUBLIC_ORDER_ENDPOINT` set, the form runs in demo mode
locally (shows success, logs the order to the browser console, sends nothing).

## Order form setup (Google Sheet + email), about 10 minutes

1. Create a new Google Sheet (e.g. "AEC Orders") in the Google account that should own the orders.
2. In the sheet: **Extensions → Apps Script**. Delete the sample code and paste in
   the contents of `google-apps-script/Code.gs`.
3. Optionally set `NOTIFY_EMAIL` at the top (by default alerts go to the Google account that owns the script). Save.
4. In the function dropdown pick **testSetup** and click **Run**. Approve the permissions
   (Google will warn the app is unverified because it's your own script: Advanced → Go to project).
   You should see a test row in the "Orders" tab and get a test email. Delete the test row.
5. **Deploy → New deployment →** type **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   Click Deploy and copy the **Web app URL** (ends in `/exec`).
6. Put that URL in the site config:
   - Locally: copy `.env.example` to `.env` and paste it in.
   - On Netlify: it is set in `netlify.toml` under `[build.environment]`; change it there and push.

**Current setup:** the live site uses the "AEC Orders" sheet owned by aman.engs786@gmail.com
(Apps Script project "AEC Order Receiver"); order alerts go to that inbox.

If you edit `Code.gs` later, use **Deploy → Manage deployments → Edit → New version**
so the URL stays the same.

## Deploy on Netlify via GitHub

1. Create an empty repository on GitHub (no README), then push this project:
   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. In Netlify: **Add new site → Import an existing project → GitHub** and pick the repo.
   Build settings are read from `netlify.toml` (build `npm run build`, publish `dist`).
3. Click Deploy. (`PUBLIC_ORDER_ENDPOINT` is already in `netlify.toml`.)

Every push to `main` now redeploys the site automatically.

## Online payment (Razorpay)

1. In Netlify, add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` as environment variables (use test keys first).
   Never put them in this repo: it is public.
2. Set `payments.online` to `true` in `src/data/site.js` and push.
3. Only products with `payOnline: true` show the Pay button.

In Razorpay, turn on automatic capture. Before making a paid order, check that the payment ID
is in the Razorpay dashboard: the sheet alone is not proof of payment.

## Editing content

- **Products:** edit `src/data/products.js`. Each product has a `slug` (used in its URL),
  name, category, price, MRP, optional badge, images, description, highlights and specs.
- **Quote-only items:** leave out `price` and the site shows "Price on quote" and "Get a quote".
- **Photos:** save each as a 1200px `.webp` plus a 600px copy ending in `-600.webp` (see `photos()` in `products.js`).
- **Images:** put real photos (square, ~1200×1200 JPG/WebP) in `public/images/products/`
  and reference them in the product's `images` list. The current SVGs are placeholders.
- **Business details:** phone, email and address in `src/data/site.js`.
