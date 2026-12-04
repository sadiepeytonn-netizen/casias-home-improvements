# Casias Home Improvements — website mockup

Mockup site for Casias Home Improvements (Gabriel Casias), Amarillo, TX.

React + Vite + react-router + framer-motion, prerendered to static HTML per route (`scripts/prerender.mjs`), with per-page meta, JSON-LD (LocalBusiness, Service, FAQPage, BreadcrumbList), `sitemap.xml`, `robots.txt` (AI crawlers allowed) and `llms.txt`.

```
npm install
npm run dev      # local dev
npm run build    # outputs dist/
```

## Facts used (from Google profile, Yelp, Nextdoor, MapQuest, CitySquares)
- Phone (806) 448-9670, call or text
- Hours Mon–Fri 8 AM–5 PM
- Owner Gabriel Casias
- Services: bathroom remodels, showers/tubs, tile, backsplash & counters, LVP & tile flooring, epoxy floors & countertops, drywall/framing/texture/paint, kitchen updates, doors, windows, trim
- Google rating 5.0 (2 reviews); Nextdoor recommendation quoted on the home page

## Placeholders to confirm with the owner
- [ ] **Contact form is in demo mode** — it sends nothing. Pick a destination (email / Formspree / etc.) before going live.
- [ ] **Service area towns** (Canyon, Bushland, Panhandle, Hereford, Claude) are a guess at "Amarillo and surrounding areas".
- [ ] **Street address** (5502 Everett Ave, 79106, from directories) is not shown on the site; Google hides it. Confirm whether to publish it.
- [ ] **Photos**: the hero and wall animation are illustrations. Swap in Gabriel's real project photos (Yelp/Nextdoor have ~23).
- [ ] Business name: listings use both "Casias Home Improvements" and "Casias Home Renovations".
- [ ] Email address, license/insurance details, and a domain (`SITE_URL` in `src/data.js`).
- [ ] Google review text, if he'd like reviews quoted.
