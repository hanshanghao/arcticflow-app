# Arctic Flow — White-Label Website & App (Sellable Distribution Bundle)

All-in-one **marketing website + working demo app** for air-conditioning
contractors: daily job booking, crew scheduling, invoicing, online-payment
simulation and post-job extra charges.

A pure static product — **no build step, no server, no dependencies.** Install
anywhere in minutes, rebrand from one config file, and sell or deploy it.

## What's inside

```
arcticflow-site/
├── index.html            Marketing / landing page
├── app.html              WORKING demo app (jobs, crew board, invoices, extras)
├── privacy.html          Privacy policy (template)
├── terms.html            Terms of service (template)
├── 404.html              Not-found page
├── css/style.css         Site styles
├── css/app.css           App-dashboard styles
├── js/config.js          ★ WHITE-LABEL CONFIG — edit one file to rebrand
├── js/branding.js        Applies the config to every page automatically
├── js/main.js            Landing-page behavior (counters, snow, menu)
├── js/data.js            Demo data + localStorage layer for the app
├── js/app.js             App logic (scheduling, invoicing, extras, export)
├── images/               OG cover, favicons, PWA icons
├── tools/generate-images.py   Regenerates everything in images/
├── docs/WHITE-LABEL.md   Rebrand + deploy guide
├── LICENSE               End-user license template for distribution
├── robots.txt
├── sitemap.xml
├── site.webmanifest      PWA manifest (installable)
├── _headers              Security headers (Netlify/Cloudflare Pages)
└── .nojekyll             Serves _headers verbatim on GitHub Pages
```

## The white-label config

Edit **`js/config.js`** and the whole site rebrands automatically — brand name,
hero headline, theme colors, store & social links, emails, legal company,
footer copyright, and lead-capture form. See `docs/WHITE-LABEL.md`.

## The working app

`app.html` is a genuinely functional dashboard, not just screenshots:

- Book & schedule jobs (add, edit, delete, advance status)
- Crew board with assigned technicians
- Create invoices with line items + auto-calculated totals
- Add post-job **extra charges** and link them to invoices
- Export all data as JSON, reset demo data

All data persists in the browser (`localStorage`) — no backend required.

## Preview / run locally

**Easiest (works in Safari too — single self-contained file, no server):**
```bash
python3 tools/make-standalone.py   # creates preview-standalone.html
# then double-click preview-standalone.html in any browser
```

**One-click launcher (macOS):** double-click `preview.command`.

**Manual server:**
```bash
cd arcticflow-site
python3 -m http.server 8080
# open http://localhost:8080        (landing)
# open http://localhost:8080/app.html (app)
```

> Note: double-clicking `app.html` directly can fail in **Safari** due to its
> `file://` restriction. Use `preview-standalone.html`, `preview.command` or
> the http server above.

## Deploy anywhere (static)

Drag & drop to **Netlify**, **Cloudflare Pages**, **GitHub Pages**, Vercel,
S3 or cPanel. Security headers are set via `_headers`.

## Sell on Payhip / Gumroad / your store

The product is packaged as a downloadable build. For listing copy, screenshots
and pricing suggestions see **`docs/PAYHIP-LISTING.md`**.

## Before you launch

1. Edit `js/config.js` (brand, domain, emails, links, theme)
2. Set `formEndpoint` to your lead form (or leave blank)
3. Regenerate images if you change colors → `python3 tools/generate-images.py`
4. Review `privacy.html` / `terms.html` and `LICENSE` with counsel
5. Update `sitemap.xml` dates and `robots.txt` domain

## Regenerating images

Requires Python + Pillow:

```bash
pip install pillow
python3 tools/generate-images.py
```
