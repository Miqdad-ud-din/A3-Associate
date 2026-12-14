# Build Plan

## Recommended stack

A static/lightly-dynamic 5-page marketing site doesn't need a heavy
framework. Recommended approach, roughly in order of preference:

1. **Vite + React + Tailwind CSS** (if you want component reuse for the nav/
   footer/cards across 5 pages and may add more pages later, or want a
   contact form with client-side validation feel). Use `react-router-dom`
   for the 5 routes.
2. **Plain HTML + Tailwind CDN/CLI + a few `<template>`/JS includes** (if you
   want the absolute simplest deploy — e.g. static hosting, no build step).
   Closest to what the Stitch exports already are.
3. **Next.js** only if SEO/server-rendering or a future blog/CMS is likely.
   Probably overkill for 5 static pages but mention it if the client wants
   to add a blog or careers page later.

Given the Stitch mockups are plain HTML + Tailwind CDN, **option 2 is the
fastest path to a working site**, but **option 1 is better long-term** for
maintaining shared nav/footer across 5 pages without copy-pasting. Ask the
user which they'd prefer if unclear; default to option 1 since it scales
better and isn't much more setup cost.

## Tailwind setup

Convert the inline `tailwind.config` script (repeated in every Stitch file)
into a single real `tailwind.config.js`, sourced from `01-DESIGN.md`'s
front-matter. Do this once, not per-page.

Also install Tailwind properly (`npm install -D tailwindcss postcss
autoprefixer`) rather than the CDN script — the CDN version is fine for
prototyping but shouldn't ship to production (no purging, large bundle,
console warning in Tailwind itself).

Fonts: Montserrat (headings) + Open Sans (body) + Material Symbols
Outlined (icons), all currently loaded via Google Fonts `<link>` tags.
Keep this approach or self-host the fonts for performance — either is fine.

## Suggested file structure (React + Vite option)

```
a3-associates/
├── public/
│   ├── logo.svg                 # needs sourcing — see open questions below
│   └── images/                  # real photography, replacing lh3.google... placeholders
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # shared across all 5 pages
│   │   ├── Footer.jsx           # shared across all 5 pages
│   │   ├── ProductCard.jsx
│   │   ├── IndustryCard.jsx
│   │   └── ContactForm.jsx
│   ├── data/
│   │   ├── products.js          # pulled from 02-CONTENT-VERIFIED.md, not Stitch
│   │   └── industries.js        # same
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Products.jsx
│   │   ├── Industries.jsx
│   │   └── Contact.jsx
│   ├── App.jsx                  # router setup
│   ├── main.jsx
│   └── index.css                # Tailwind directives
├── tailwind.config.js           # generated from 01-DESIGN.md
├── postcss.config.js
├── package.json
└── index.html
```

## Build order (recommended sequence)

1. **Scaffold** the Vite + React + Tailwind project, wire up
   `tailwind.config.js` from `01-DESIGN.md` tokens exactly (colors, spacing,
   fontSize, borderRadius all map directly).
2. **Build shared `Navbar` and `Footer` components first** — every Stitch
   page has near-identical nav/footer markup, just with the active link
   changed. Extract once, parameterize the active route.
3. **Build `data/products.js` and `data/industries.js`** directly from
   `02-CONTENT-VERIFIED.md` — do not transcribe from the Stitch HTML, to
   avoid carrying forward the Bitumen grade error and other flagged issues.
4. **Build pages in this order:** Home → Products → Industries → About →
   Contact (Home first since nav/footer get finalized there; Contact last
   since it needs the most new work — real form backend, real map or no
   map, decisions on the fabricated content in `03-CONTENT-FLAGS.md`).
5. **Replace placeholder images.** Every Stitch page's hero/section photos
   point to temporary `lh3.googleusercontent.com` URLs. Source real/licensed
   industrial photography (refineries, fuel tankers, fuel stations) or
   regenerate with an image-gen tool, and self-host in `public/images/`.
6. **Resolve every item in `03-CONTENT-FLAGS.md`** before calling any page
   done — each one needs either a real answer from the client or removal
   from the page. Do not ship placeholder/fabricated facts.
7. **Wire the contact form to something real** — recommend Formspree,
   FormSubmit, or a small serverless function (e.g. on Vercel/Netlify) that
   sends to `info@a3associate.pk`. The current Stitch JS only fakes success
   with `setTimeout`.
8. **Source a real logo.** The Stitch files all embedded the same base64
   PNG (now stripped to `logo-placeholder.png` in the saved exports). Ask
   the client for a vector (SVG/AI/EPS) version of the A3 logo; the PDF
   profile's cover page has a teal/grey "A3" mark with "ASSOCIATES (Pvt)
   Ltd." wordmark that can be used as a visual reference if no vector file
   exists, but a raster recreation should be avoided for a real site if at
   all possible (favicon, retina displays, etc. all want vector).
9. **Responsive QA pass** — Stitch mockups use `md:`/`lg:`/`xl:` breakpoints
   reasonably well already; verify on real devices/widths, especially the
   Products grid (1/2/3/4 cols) and Industries grid (1/2/3/5 cols, the
   5-column breakpoint is unusually wide and may need adjustment).
10. **Accessibility pass** — add proper `alt` text (Stitch used `data-alt`
    attributes instead of real `alt`, which is invisible to screen readers
    — this needs fixing everywhere images appear), verify form labels are
    properly associated with inputs (Stitch's labels look correctly
    associated already, double check), and check color contrast on
    text-over-image hero sections.

## Open questions to ask the client before/while building

Surface these early — they block several of the content-flag fixes:

1. Real physical address (or confirm: no address should be shown publicly)
2. Real business hours / support availability, and correct timezone (PKT)
3. Whether A3 holds any ISO or other certifications (About page currently
   claims this in the mockup — needs confirming or removing)
4. Whether A3 does any international trade, or is purely domestic (Contact
   page FAQ currently claims international — needs confirming or removing)
5. Whether a client portal exists or is planned (remove the "Access Client
   Portal" link if not)
6. A vector logo file
7. Real photography, or budget/preference for stock photography licensing
8. Founding year / years in operation, if they want a "X years" stat shown
9. Social media handles (LinkedIn/Twitter/Instagram are mentioned but no
   actual links/handles were ever provided)
