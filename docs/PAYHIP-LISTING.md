# Payhip Product Listing — Copy & Setup

Ready-to-paste content for selling Arctic Flow on **Payhip** (works for
Gumroad and other digital marketplaces too).

## Product title

**Arctic Flow — AC Contractor Website + Working App (White-Label, Standard & Extended Licenses)**

*(Shorter variants)*
- Arctic Flow — AC Contractor SaaS Landing Page + App (HTML/CSS/JS)
- AC Contractor Business App + Marketing Website (Redeploy & Rebrand)

## Short tagline

> A sales-ready website **and** a genuinely working contractor app — booking,
> crew scheduling, invoicing and extra charges — all in pure HTML/CSS/JS.

## Full description

**Sell it to one client, launch it yourself, or use it as your own SaaS
landing page.** Arctic Flow is a complete, polished, self-contained product for
air-conditioning contractors:

- A modern, conversion-focused **marketing website** (hero, features, workflow,
  team board, billing visual, security, reviews, pricing, CTA).
- A **working demo app** (`app.html`) — schedule jobs, run a crew board, build
  invoices with line items, add post-job extra charges, and export your data.
- **White-label by design** — edit ONE file (`js/config.js`) to change the
  brand name, domain, colors, emails, store links and legal details. The whole
  site rebrands instantly.

### Why buyers love it
- **No build step, no server, no dependencies.** Pure HTML/CSS/JS. Upload to
  Netlify, Cloudflare Pages, GitHub Pages or cPanel and it just works.
- **It actually functions.** The demo app stores data in the browser
  (localStorage) — no backend, no API keys, no monthly fees.
- **Fully rebrandable** in minutes. Logo, colors and text all driven from
  one config file.
- **Mobile responsive** + PWA manifest (installable), SEO meta, Open Graph,
  security headers, favicons and icons all included.

### What's included (the download)
- `index.html` — landing page
- `app.html` — working job scheduling / invoicing demo app
- `privacy.html`, `terms.html`, `404.html` — legal & error pages (templates)
- `css/`, `js/`, `images/`, `tools/` — styles, behavior, icons, image generator
- `docs/WHITE-LABEL.md` — step-by-step rebrand & deploy guide
- `LICENSE` — end-user license template
- `robots.txt`, `sitemap.xml`, `site.webmanifest`, `_headers`

### Use cases / license (TWO tiers — set up as two Payhip products)
- **Standard** — design, build & deploy for **one (1) client** (or your own use).
- **Extended** — design, build & deploy for **unlimited clients** (agency /
  white-label use).
- ⚠️ **Neither** tier allows reselling the site itself as a template/theme to
  the public. You sell finished client deliverables *and your services*, not
  copies of the product. Full terms in the included `LICENSE`.

### Requirements
- Any static host (or just open the files locally).
- **No** coding, **no** backend, **no** payment processor required.

## Pricing suggestions
- **Standard license:** $49 — one client / own use
- **Extended license:** $149–$249 — unlimited clients / agency white-label

## Two-product store setup (recommended)
1. Create **two** Payhip products from the same build:
   - *"Arctic Flow — Standard License ($45–$65)"*
   - *"Arctic Flow — Extended License ($149–$249)"*
2. Both ship the identical `arcticflow-payhip.zip` download.
3. The two differ only in **price** and the **license** you grant. List each
   with its own license tier clearly in the description, or use Payhip's
   license fields / custom checkout notes.
4. Add the later tier's license line to the download folder's `LICENSE` if
   you prefer to keep one build (see note below).

> **Note on licensing the download.** The `LICENSE` file in the build lists
> BOTH tiers. If you sell the two tiers as separate Payhip products, we
> recommend you keep two thumbnail/description sets and, optionally, two
> ZIPs whose `LICENSE` is trimmed to the purchased tier. A small
> `tools/build-dist.py --license standard|extended` switch makes this easy.

## Category & tags (Payhip)
- Category: **Websites & Templates** → Landing Pages
- Tags: `ac contractor`, `hvac`, `web template`, `landing page`, `html css js`,
  `saas website`, `service business`, `scheduling`, `invoicing`, `white label`

## Screenshots to capture for your listing

Ready-made screenshots are already generated in the project's **`screenshots/`**
folder *(not shipped to buyers — for your listing):*

| File | What it shows |
|------|---------------|
| `screenshots/01-hero.png` | Hero section (desktop) |
| `screenshots/02-features.png` | Features grid |
| `screenshots/03-pricing.png` | Pricing section |
| `screenshots/04-app-schedule.png` | Working app — Schedule view |
| `screenshots/05-app-invoices.png` | Working app — Invoices view |
| `screenshots/06-app-invoice-modal.png` | Working app — "New invoice" form |

Optional extra: mobile shot of the hero (capture at ~390×844).

### Regenerate screenshots
The images were captured headlessly. To regenerate or add a mobile shot:

```bash
# 1. serve the site
python3 -m http.server 8080
# 2. desktop hero
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new \
  --disable-gpu --screenshot=screenshots/01-hero.png --window-size=1440,900 \
  http://localhost:8080/
# 3. mobile hero
#    swap --window-size to 390,844 and load http://localhost:8080/
# For mid-page sections (features/pricing) use the CDP script approach
# in tools/capture-screenshots.js and just replace the URLs.
```

## After-sale notes (auto-respond / download page)
> Your download is ready. Open `docs/WHITE-LABEL.md` first — it shows you how
> to rebrand the whole product by editing one config file, and how to deploy it
> in minutes. Review `LICENSE`, `privacy.html` and `terms.html` with your legal
> counsel before launch. Thank you!
