# Arya Clinic — Website

Marketing website for **Arya Clinic — Childcare · Ortho · Multispeciality**, Shaili Gardens, X Road, Yapral, Hyderabad.

The site is a fast, dependency-free static build (plain HTML, CSS and vanilla JavaScript). No build step or server is required.

**Live site:** https://krishvamc05.github.io/orbit-space-49d406c7/ (GitHub Pages, served from `main`).

---

## Quick start

- **Preview locally:** double-click `index.html`, or run a local server from this folder:
  ```bash
  python3 -m http.server 8080
  # then open http://localhost:8080
  ```
- **Deploy:** upload this whole folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, cPanel, S3). Drag-and-drop on Netlify or Cloudflare Pages works as-is.

---

## Folder structure

```
arya-clinic-website/
├── index.html                # All page content (single page, anchor navigation)
├── css/
│   └── styles.css            # Design tokens, layout, components, responsive rules
├── js/
│   └── main.js               # Mobile nav, live open/closed status, reveal animations
├── assets/
│   ├── logo-mark.svg         # Recreated signboard mark: "A" + wave + eye
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   └── images/
│       ├── clinic-front.jpg      # Clinic storefront / signboard (from supplied photo)
│       ├── clinic-interior.jpg   # Doctor's consultation desk (from Google listing photo)
│       ├── clinic-lounge.jpg     # Waiting lounge (from Google listing photo)
│       └── og-cover.jpg          # 1200×630 social share image
└── README.md
```

## What's on the page

1. **Hero** — Childcare · Ortho · Multispeciality headline, click-to-call, directions, Google 5.0 rating, storefront photo, live "Open now / Closed" chip.
2. **Specialities** — Childcare (paediatrics), Ortho, and Multispeciality cards with indicative services and doctor attribution.
3. **About** — clinic description, interior photos, visitor thank-you quote, rating badge.
4. **At a glance** — 5.0 rating · 2 specialists · 88 open hours/week · 3 specialities.
5. **Doctors** — Dr. B. Ravi Kiran (MBBS, DCH (OSM) · Children's Specialist) and Dr. B. S. Sharma (MS, Ortho), styled after the red nameplates on the clinic signboard.
6. **Reviews** — 5.0 rating summary, bars and the three named Google reviews (4 total).
7. **Visit us** — address, phone, opening hours (today's row highlighted automatically), live status pill, Google Map embed, call and directions buttons.
8. **CTA band, FAQs, footer**, a **floating WhatsApp button** (bottom-right; opens `wa.me/918790485630` with a prefilled appointment message) and a **sticky Call / Directions bar** on mobile.

### Behaviour notes

- **Opening hours** are evaluated in **India Standard Time** regardless of the visitor's timezone: Mon–Sat 8:00 AM–10:00 PM, Sun 9:00 AM–1:00 PM. The status re-checks every minute.
- Phone links use `tel:+918790485630` (the listing's `087904 85630` without the trunk `0`).
- The WhatsApp button uses the same number (`https://wa.me/918790485630`). If the clinic has a separate mobile/WhatsApp number, replace that link in `index.html` (search `wa.me`).
- The logo mark (`assets/logo-mark.svg`, `favicon.svg`, `apple-touch-icon.png`) is a vector redraw traced from the signboard photo — yellow "A" with a sweeping wave, eye and red pupil.
- Motion is disabled automatically for visitors with `prefers-reduced-motion`, and all content is visible without JavaScript.
- Basic SEO is included: meta description, Open Graph tags, `MedicalClinic` JSON-LD structured data with address, hours, phone and rating.

---

## Sources for the content

Everything on the site comes from the files supplied in the parent folder:

| Content | Source |
|---|---|
| Clinic name, phone, address, plus code, hours, rating, reviews | Google Business Profile screenshot (`WhatsApp Image 2026-12-23 at 15.08.03.jpeg`) and Google AI overview screenshot (`…15.04.14.jpeg`) |
| "Childcare ✦ Ortho ✦ Multispeciality", doctor names and qualifications, storefront photo | Signboard photo (`AL4_…-no.jpg`) |
| Review count, 88 h/week open, specialities, description, photo count | GBP audit PDF (`gbp-audit-arya-clinic-…pdf`) |
| Interior photos, lounge photo | Cropped from the Google listing screenshots (low resolution — replace when originals are available) |

## Please verify before publishing

- **Second phone number:** the signboard shows a mobile "For Appointments" number that is blurred in the supplied photo, so it was **not** included. Add it (hero, CTA, `Contact` blocks, `tel:` links and the WhatsApp button if preferred) once confirmed. Also confirm that **087904 85630** is registered on WhatsApp — the floating button currently points to it.
- **Doctor qualification spelling:** "MBBS, DCH (OSM)" is read from the signboard; correct it if the intended text differs (e.g. DCH).
- **Services lists** under Childcare / Ortho / Multispeciality are realistic and based on the listed specialities, but they are **indicative** — confirm the clinic actually offers each item (the page already carries a note asking patients to call and confirm).
- **Profile details:** doctor availability, consultation fees, and whether walk-ins are accepted were not available, so the copy asks visitors to call ahead instead of promising them.
- **Custom domain:** `og:image`, `twitter:image`, `og:url`, `canonical` and the JSON-LD `url` currently point to `https://krishvamc05.github.io/orbit-space-49d406c7/`. If you move to a custom domain, update those absolute URLs in `index.html`. The Google Maps embed works without an API key; if you later add one, swap in the official Embed API URL.

## Editing tips

- **Hours:** keep three places in sync — `HOURS` in `js/main.js`, the `.hours` table in `index.html`, and `openingHoursSpecification` in the JSON-LD block.
- **Phone number:** search `918790485630` (links, including the `wa.me` WhatsApp button) and `087904 85630` (display text) in `index.html`.
- **Colours & fonts:** change the tokens at the top of `css/styles.css` (`--navy-900`, `--yellow`, `--red`, `--font-display`, `--font-body`).
- **Fonts:** Barlow Condensed and Manrope are loaded from Google Fonts with system fallbacks; the site still works offline with fallback fonts.

## Credits

- Fonts: [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed) and [Manrope](https://fonts.google.com/specimen/Manrope) via Google Fonts (SIL Open Font License).
- Icons: custom inline SVG set; the ortho bone icon path is adapted from [Lucide](https://lucide.dev) (ISC License); the WhatsApp glyph is from [Simple Icons](https://simpleicons.org) (CC0).
