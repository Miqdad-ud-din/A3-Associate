# Content Flags — Fabrications/Errors Found in Stitch Mockups

Quick per-page list of things Stitch invented or got wrong, found while
reviewing each exported mockup against the real company PDF. Cross-check
the final build against this list before launch.

## Home page (stitch-home.html)
- Bento product cards use shorthand specs ("RON 92/95/97", "High Viscosity")
  that are fine as marketing copy but should not be treated as exhaustive
  technical specs — point users to the full Products page for real numbers.
- "15+ Years of Operational Excellence" floating stat badge — **not in
  source PDF.** Confirm with client or remove.
- "12+ Products" / "15+ Industries Served" stats — these two numbers DO
  match the real counts (12 products, ~15 industries), so they're fine to
  keep.
- "Pakistan-wide Reach" — consistent with source ("serve businesses across
  Pakistan"), fine to keep.

## About Us page (stitch-about.html)
- "15+ Years of Collective Industrial Experience" floating card — **not in
  source PDF**, same issue as Home page.
- "Licensed & ISO Certified Supply Chain Partner" badge — **no certification
  claims appear anywhere in the source PDF.** This is a regulatory/legal
  claim — do NOT ship this without the client explicitly confirming A3 holds
  these certifications. Mis-stating certifications is a real liability risk,
  not just a content nitpick.

## Products page (stitch-products.html)
- **Bitumen spec "VG-10 / VG-30"** — wrong. Real grades per source PDF are
  penetration grades **40/50, 60/70, 80/100**. Fix this before shipping.
- HSD card shows single-point "Density: 840 kg/m³" — source gives a range
  (820–845 kg/m³). Single point is inside the range so not "wrong," but
  prefer showing the full range for accuracy.
- LDO card shows "Density: 0.85" (i.e. 850 kg/m³) — same issue, source range
  is 850–900 kg/m³.
- Base Oils card "Group I / II / III" — **not in source PDF.** This is a
  real industry classification system so it's plausible, but A3's own
  material doesn't make this claim. Either confirm with client or remove.
- Lubricants card "Multi-grade" — generic, not sourced, low risk to keep as
  marketing language but not a verified spec.
- A couple of product icons mismatch (Naphtha got a tooth/dentistry icon).
  Pure visual bug, not a content issue — fix during build.

## Industries page (stitch-industries.html)
- Intro paragraph: "**Faisalabad's** textile mills" — specific city name,
  **not in source PDF.** Remove or confirm.
- Glass industry icon is a cocktail/wine-glass icon, not industrial glass —
  visual bug, fix during build.
- Mining icon (`handyman`/wrench) doesn't read as mining — minor visual
  polish item.

## Contact page (stitch-contact.html)
- Footer address: **"Energy Plaza, Main Industrial Area, Karachi,
  Pakistan"** — **entirely fabricated.** No address appears anywhere in the
  source PDF. Do not ship a fake address. Either get the real address from
  the client or omit the address block entirely.
- Map card labeled "A3 Associates Head Office" / "Karachi, Pakistan" — same
  issue, tied to the fabricated address above. The "map" itself is also just
  a static AI-generated image, not a real embedded map — needs to be
  replaced with a real Google Maps embed once a real address exists, or
  removed.
- Footer: "**Available Mon-Sat: 09:00 - 18:00 (PST)**" — fabricated hours,
  and PST is the wrong timezone code for Pakistan anyway (Pakistan uses PKT,
  UTC+5; PST is US Pacific Time). Fix or remove.
- FAQ answer: "We primarily partner with **power plants, industrial
  manufacturing facilities, and aviation companies**" — source PDF lists 15
  named industries, none of which is literally "aviation companies" as a
  client category (Jet A-1 is a *product*, not a stated client vertical).
  Either broaden this answer to match the real industries list or remove
  the FAQ.
- FAQ answer: "manages complex **international trade logistics** and
  petroleum storage across key global corridors" — contradicts the source
  PDF, which frames A3 as serving "businesses across Pakistan" domestically.
  This is a meaningful factual claim about company capability — do not ship
  without client confirmation.
- "Access Client Portal" link and "24/7 industrial hotline" — neither
  exists per the source material. A portal implies a login system that
  would need to actually be built. Remove both unless the client confirms
  these are real and provides the portal URL / hotline number.
- The contact form's "Sent Successfully!" state is fake (pure
  `setTimeout` in JS) — no actual email/backend wiring. Needs a real
  submission handler (e.g. a serverless function, FormSubmit/Formspree, or
  a mail API) before launch.

## Cross-page consistency issues (not factual, but worth fixing)
- CTA buttons inconsistently use `bg-tertiary-container` vs `bg-tertiary` vs
  a hardcoded `bg-[#F2A93B]` across the five pages — all the same intended
  amber color, but the token usage drifted between Stitch generations.
  Normalize to one token (`tertiary-container` per DESIGN.md) across the
  whole build.
- The logo was embedded as a long base64 PNG string identically on every
  page — already stripped to `logo-placeholder.png` in the saved files.
  A real logo asset (ideally SVG) needs to be sourced/placed at build time.
- All Stitch hero/section background photos point to temporary
  `lh3.googleusercontent.com` AI-preview URLs — these will eventually break
  and should be replaced with licensed stock photography or real company
  photography before launch.
