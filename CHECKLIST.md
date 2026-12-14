# Pre-Launch Checklist

Derived from `03-CONTENT-FLAGS.md` and `04-BUILD-PLAN.md`. Don't consider
any page "done" until its section below is fully checked off.

## Blocking — needs client input before launch

- [ ] Confirm real physical address, or confirm site should show none
      (currently fabricated as "Energy Plaza, Main Industrial Area,
      Karachi, Pakistan" in the Contact mockup — must not ship as-is)
- [ ] Confirm real business/support hours and correct timezone (PKT, not
      PST) — or remove the hours block entirely
- [ ] Confirm whether A3 holds any ISO or other certifications — the About
      mockup claims "Licensed & ISO Certified Supply Chain Partner" with no
      backing in the source material; this is a legal/compliance claim, not
      just marketing copy
- [ ] Confirm whether A3 does international trade or is Pakistan-domestic
      only — Contact mockup FAQ claims "international trade logistics...
      across key global corridors," which contradicts the source PDF's
      domestic framing
- [ ] Confirm whether a client portal exists — remove "Access Client
      Portal" link if not
- [ ] Confirm whether a 24/7 hotline exists and get the real number, or
      remove the claim
- [x] Get a vector logo file (SVG/AI/EPS) — **resolved**: high-res raster
      logo extracted directly from the company's source PDF (page 1, vector
      content rasterized at 600 DPI) and cleaned to transparent PNG. See
      `assets/logo/`. Note: this is still a *raster* PNG, not true vector —
      if a real SVG/AI file exists at the client's end, prefer that for
      crisper scaling at very large sizes (e.g. print, large banners). The
      extracted PNGs are high-resolution enough for all normal web use
      (navbar, footer, favicon, social previews).
- [ ] Get real/licensed photography, or confirm budget/approach for stock
      imagery — currently using temporary AI-preview image URLs
- [ ] Confirm founding year / years-in-business if a "15+ years" or similar
      stat is wanted anywhere (currently fabricated in Home and About
      mockups)
- [ ] Get real social media handles/URLs for LinkedIn, Twitter, Instagram

## Content accuracy — fix without needing client input (source material already has the right answer)

- [x] Bitumen spec corrected to penetration grades **40/50, 60/70, 80/100**
      (not "VG-10/VG-30") — served live from DB (seeded correctly); shown on
      /products
- [x] HSD density shown as range **820–845 kg/m³** (not single point 840) —
      from DB
- [x] LDO density shown as range **850–900 kg/m³** (not single point 850) —
      from DB
- [x] Base Oils "Group I/II/III" language removed or flagged as
      unconfirmed (not in source PDF) — not present in DB content
- [x] Industries intro paragraph — remove "Faisalabad" city reference (not
      in source PDF) or generalize — intro on /industries generalized, no city
      named
- [x] All `data-alt` attributes converted to real `alt` attributes on every
      `<img>` — no `data-alt` remains; only the logo `<img>`s exist (real
      `alt`), product/industry icons are decorative ligature glyphs

## Functional

- [x] Contact form submits to a real backend (not the `setTimeout` fake
      success in the Stitch JS) — posts to `/api/contact`
- [x] Map card either uses a real embedded map tied to a confirmed address,
      or is removed if no address will be published — **removed** (no map/
      address shipped; will re-add only if a real address is confirmed)
- [x] All nav links point to real routes (`/`, `/about`, `/products`,
      `/industries`, `/contact`) — shared Navbar/Footer use real routes
- [x] "Get a Quote" CTA button — **removed** at client request from the navbar
      (desktop + mobile) and the Home hero. Conversion now flows through the
      "Contact"/"Contact Sales"/"Talk to Our Team" links and the contact form

## Visual/consistency

- [x] CTA/amber buttons normalized to one Tailwind token across all 5 pages
      (mockups mix `bg-tertiary-container`, `bg-tertiary`, and hardcoded
      `bg-[#F2A93B]` for what should be the same color) — standardized on
      `bg-tertiary-container` + `hover:bg-tertiary`
- [x] Naphtha icon fixed (currently a tooth/dentistry icon — visual bug) —
      DB uses `science`
- [x] Glass industry icon fixed (currently a wine-glass icon, not
      industrial glass) — DB uses `window`
- [x] Mining icon reviewed (currently a generic wrench/handyman icon) —
      DB uses `terrain`
- [ ] All `lh3.googleusercontent.com` placeholder image URLs replaced with
      self-hosted production images — placeholder URLs **removed** (no longer
      shipped); currently using brand-gradient/geometric panels as interim
      visuals. **Photo wiring is now in place**: hero backgrounds (Home, About,
      Products, Industries) and the Home/About decorative panels render a
      self-hosted photo automatically when one is dropped into
      `public/images/hero/` or `public/images/sections/` with the documented
      name (see `public/images/README.md`), and fall back to the gradient/icon
      placeholder until then (`lib/public-image.ts`). Still pending: the actual
      licensed/owned photo files from the client

## Technical/production readiness

- [x] Tailwind installed properly via npm + config file (not the CDN
      `<script>` tag used in the mockups) — `tailwind.config.ts` + PostCSS
- [ ] Responsive QA done at real breakpoints, especially:
      - Products grid (1 / 2 / 3 / 4 columns)
      - Industries grid (1 / 2 / 3 / 5 columns — the 5-col breakpoint is
        unusually wide, double check it doesn't break on common laptop
        widths)
      Code review: breakpoints are sound — Products uses
      `grid-cols-1 md:2 lg:3 xl:4`; Industries uses
      `grid-cols-1 sm:2 lg:3 xl:5`. The 5-col only engages at ≥1280px inside a
      1280px max-width container (~230px columns), so common 1366/1440 laptops
      land on the 3-col `lg` layout — no break expected. Still needs a real
      visual pass in-browser at each width to close out fully.
- [x] Color contrast checked on all text-over-image hero sections — white
      text on the solid-navy heroes (Contact) and the center-aligned gradient
      heroes (Products, Industries) already clears WCAG AA. The two
      left-aligned gradient heroes (Home, About) had body text sitting over the
      gradient's pure-teal `#0FA89C` corner at only ~3:1; added a left-anchored
      dark scrim that lifts them past 4.5:1 without muting the brand gradient
- [x] Keyboard navigation and visible focus states checked on all
      interactive elements (nav, buttons, form fields, FAQ accordions) — added
      a site-wide `:focus-visible` ring (zero-specificity `:where()` so the
      contact form's own focus styling still wins) and a "Skip to content" link
      in the public layout. Form fields already had focus rings + associated
      labels + `aria-invalid`/`aria-describedby`; no FAQ accordions exist in
      the build
- [x] Basic SEO: page titles, meta descriptions, and at least one `<h1>`
      per page set correctly (mockups have page `<title>` tags already —
      verify meta description tags are added too) — each public page exports
      `metadata` (title + description) and has a single `<h1>`
- [x] Favicon set (depends on having the real logo) — set in root layout to
      the square logo mark
