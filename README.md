# 🛒 Grocery Price Watch — v1 (Bakersfield)

A weekly-ad-style website that compares grocery prices across Bakersfield stores.
**Every price is verified by hand — no bots, no Instacart markups, no fake urgency.**

## What's on the site (v1)
- **🔥 Smokin' Hot Deals** — biggest real savings, computed live from verified prices
- **⏰ Deal Clock** — live countdown to the Albertsons/Vons ad rollover (Tue 11:59pm)
- **⏳ Timed Deals** — every deal has a real end date and a live countdown under it
- **🛒 Every Item, Every Store** — 44 items × 10 stores, cheapest unit price highlighted green, price-type tags (CLIP / ONLINE / MEMBER), "last verified" on every price
- **🧺 Basket Builder** — tap your list, see totals per store, cheapest one-stop, and the cheapest 2-store split when splitting saves money
- **📰 Weekly Ad Cycles** — when each store's ad turns over
- **📸 Upload a Deal** — email shelf-tag/receipt photos to museagent69@gmail.com (manual approve, or auto-add at 3 independent reports in 48h)

## Data honesty rules
- A price only ships if it was verified by a human check. `null` = not priced yet.
- Target prices were last verified Nov 25, 2026 (bot-blocked Nov 28). Walmart, Aldi, Albertsons verified Nov 28.
- Dollar General prices exist in the basket checks but DG is NOT a v1 launch store (dollar stores come later).
- Hank's Nov 28 Walmart + Target CSVs (emailed to museagent69@gmail.com) replace these seeds when they land.

## Put it on GitHub Pages (free hosting, ~5 min)
1. On github.com, create a new **public** repo (e.g. `grocery-price-watch`)
2. Click **Add file → Upload files** and drag in ALL the files from this folder
3. Go to repo **Settings → Pages** → Source: **Deploy from a branch**, Branch: **main**, folder: **/ (root)** → Save
4. Live at `https://YOUR-USERNAME.github.io/grocery-price-watch/` in about a minute

### Use your own domain (optional)
1. In repo **Settings → Pages**, enter your domain under "Custom domain" → Save
2. At your domain registrar, add a DNS record: **CNAME** host `@` (or `www`), value `YOUR-USERNAME.github.io`
3. Wait for DNS (minutes to a few hours), GitHub auto-adds HTTPS

## Updating prices
Edit `data.js` (prices + deals + verified dates), commit, done. The Google Sheet admin + real login is a v1.1 thing.

## Files
| File | What it is |
|---|---|
| `index.html` | The page (weekly-ad scroll layout) |
| `styles.css` | Warm ad-style styling |
| `data.js` | **The prices + deals — verified only** |
| `app.js` | Renders everything, countdowns, basket math |
| `config.js` | Sheet config (v1.1) |
| `sample-data.js` | Old v0 demo data (unused in v1, kept for reference) |
| `prices-template.csv` / `deals-template.csv` | Old v0 sheet templates (kept for reference) |
