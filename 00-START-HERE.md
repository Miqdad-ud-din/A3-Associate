# A3 Associates Website — Build Package

This folder contains everything needed to build the A3 Associates corporate
website. Read this file first, then the others in order.

## What this project is

A 5-page B2B marketing website for **A3 Associates (Pvt) Ltd.**, a Pakistani
energy supply and petroleum trading company. Pages: Home, About Us, Products,
Industries We Serve, Contact.

## Files in this package

| File | Purpose |
|---|---|
| `00-START-HERE.md` | This file |
| `01-DESIGN.md` | Design tokens: colors, type scale, spacing, component rules (source of truth for styling) |
| `02-CONTENT-VERIFIED.md` | All real copy/facts from the company's own PDF profile — the only source of truth for product specs, mission/vision/values, industries list |
| `03-CONTENT-FLAGS.md` | Specific factual errors and fabrications found in the Stitch mockups that must NOT be carried into the real build |
| `04-BUILD-PLAN.md` | Recommended tech stack, file structure, and step-by-step build order |
| `stitch-home.html` | Stitch-generated mockup, Home page (reference for layout/visual style only) |
| `stitch-about.html` | Stitch-generated mockup, About page |
| `stitch-products.html` | Stitch-generated mockup, Products page |
| `stitch-industries.html` | Stitch-generated mockup, Industries page |
| `stitch-contact.html` | Stitch-generated mockup, Contact page |

## How to use the Stitch HTML files

**Treat them as visual/layout references only — not as content sources.**
They were AI-generated and contain:
- Plausible-sounding but unverified facts (a fake Karachi address, invented
  business hours, an "international trade" claim not in the real company
  profile, etc. — see `03-CONTENT-FLAGS.md` for the full list)
- Placeholder stock photography from a temporary Google-hosted CDN that will
  not work in production
- A logo embedded as base64 (already stripped out and replaced with
  `logo-placeholder.png` — a real logo file needs to be sourced or recreated)
- A non-functional contact form (JS only fakes a "Sent!" state, no backend)
- Minor inconsistencies between pages (e.g. `bg-tertiary` vs
  `bg-tertiary-container` used interchangeably for the same amber color)

Use them for: layout structure, section ordering, Tailwind class patterns,
animation/interaction ideas, and the overall visual language.

Do NOT use them for: product specs, company facts, address, hours, or any
specific claim — pull those from `02-CONTENT-VERIFIED.md` instead.

## Suggested first prompt to Claude Code

> "I want to build a 5-page marketing website for A3 Associates. I've put a
> build package in this folder — please read 00-START-HERE.md first, then
> 01-DESIGN.md and 02-CONTENT-VERIFIED.md, then look at the stitch-*.html
> files for layout reference. Follow 04-BUILD-PLAN.md for the tech stack and
> file structure. Flag anything in 03-CONTENT-FLAGS.md you see repeated in
> the Stitch files so we don't accidentally ship fabricated facts."
