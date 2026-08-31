# Arctic Flow — White-Label & Installation Guide

Everything you need to rebrand and deploy your own copy of Arctic Flow. There
is **no build step** and **no server required** — it is a pure static web
product.

> **90-second version:** open `js/config.js`, change the brand name, domain and
> colors, then upload the folder to any static host. Done.

---

## 1. What you get

| Item | What it is |
|------|------------|
| `index.html` | Full marketing / landing page |
| `app.html` | **Working demo app** — book jobs, run a crew board, create invoices, add post-job extras. Data persists in the browser (localStorage). No backend needed. |
| `privacy.html`, `terms.html`, `404.html` | Legal & error pages |
| `css/` | All styles |
| `js/` | Behavior, the app logic and the **white-label config** |
| `images/` | Favicons, icons and social share images |
| `tools/generate-images.py` | Regenerates every image (requires Pillow) |
| `_headers`, `site.webmanifest`, `robots.txt`, `sitemap.xml` | Hosting / PWA / SEO files |

## 2. Rebrand in one file

Open **`js/config.js`** and edit the values. Everything is documented inline.
The highlights:

```js
brandName: 'Arctic Flow',        // show on the site
defaultDomain: 'www.arcticflow.app',
supportEmail: 'support@arcticflow.app',
appStoreUrl: 'https://apps.apple.com/...',   // your store pages
googlePlayUrl: 'https://play.google.com/...',
formEndpoint: '',                // your Formspree/lead form, or '' to disable
theme: { accent: null, accent2: null, bg: null }  // set RGB to re-theme
```

The brand name, hero headline, theme colors, store links, social links, emails,
legal company name and footer copyright **all update automatically** from this
single file.

### Want to change the logo / favicon?

Run `python3 tools/generate-images.py` to regenerate the favicon, app icons
and the 1200×630 social share card. The script draws the snowflake mark; edit
`ICE` / `CYAN` / `BLUE` near the top of the script to change the colors.

## 3. Deploy anywhere (static hosting)

Because it is 100% static you can publish on **any** host:

- **Netlify** — drag & drop the folder into the dashboard.
- **Cloudflare Pages** — connect a git repo or upload directly.
- **GitHub Pages** — push to a repo, enable Pages from the root.
- **Vercel / S3 / cPanel** — copy the folder to `public_html/`.

The `_headers` file is respected by Netlify & Cloudflare Pages for security
headers. A `.nojekyll` file is included so GitHub Pages serves files verbatim.

## 4. Preview the product

There are three ways to preview. If you double-click `app.html` in **Safari**
you may hit its `file://` "Failed to open" restriction (Safari blocks local
pages that load sibling files). Use one of these instead:

**Option A — single-file preview (works in ANY browser, easiest):**
```bash
python3 tools/make-standalone.py
# → creates preview-standalone.html — double-click it.
#    All CSS/JS are inlined, so Safari opens it with no server and no errors.
```

**Option B — one-click server launcher (macOS):**
Double-click **`preview.command`** — it starts a local server and opens the
app in your default browser automatically.

**Option C — manual server (all OS):**
```bash
cd arcticflow-site
python3 -m http.server 8080
# open http://localhost:8080        (landing)
# open http://localhost:8080/app.html (demo app)
# If localhost fails, use http://127.0.0.1:8080
```

The demo app (`app.html`) stores your data in the browser's `localStorage`.
Use **Settings → Reset demo data** to restore sample content,
**Settings → Clear all data** to wipe everything to an empty account, and
**Export** to download everything as JSON.

## 5. Legal & compliance

The pages are provided as starting templates. Replace the company name,
jurisdiction and contact emails in `js/config.js`, then review
`privacy.html` and `terms.html` **with legal counsel** before going live.
The included `LICENSE` is a template — customise it for your own
distribution terms.

## 6. Pre-launch checklist

- [ ] Edit `js/config.js` (brand, domain, emails, store & social links)
- [ ] Set `formEndpoint` to your lead-capture form, or leave empty
- [ ] Regenerate images if you changed colors (`tools/generate-images.py`)
- [ ] Update `sitemap.xml` dates and `robots.txt` domain
- [ ] Review legal pages with counsel
- [ ] Replace hero metrics in `js/config.js` (`stats`) with real numbers
- [ ] Test on mobile + desktop before launch
