# A3 Associates Logo Assets

Extracted from the company's source PDF (`Profile_Content_new.pdf`, page 1)
by rasterizing the vector page content at 600 DPI and isolating the logo ink
from the background photo via color classification. These are high-quality
PNGs with true alpha transparency — no background ghosting.

These are raster (PNG), not vector (SVG/AI/EPS). They're sufficient for all
normal web use. If the client can later provide a true vector source file,
prefer that for very large-format use (large print, big banners), but don't
block the build waiting for it.

## Which file to use where

**Recommended primary logo for the website (navbar/footer): the
`a3-logo-noPvtLtd-*` files.** Per request, these have the "(Pvt) Ltd."
line removed, showing only the "A3 ASSOCIATES" wordmark — cleaner for a
navbar/footer at small sizes. The full lockup with "(Pvt) Ltd." (the
`a3-logo-full-*` files) is kept available for contexts where the full
legal name matters, e.g. a formal document, invoice template, or the
About page if you want the complete legal entity name shown once.

| File | Use case |
|---|---|
| `a3-logo-noPvtLtd-color.png` | **Recommended primary navbar logo.** "A3 ASSOCIATES" only, full color, transparent background. Use on light backgrounds. |
| `a3-logo-noPvtLtd-color-800w.png` | Same, pre-resized to 800px wide. |
| `a3-logo-noPvtLtd-color-on-white.png` | Same, flat white background (no transparency) — for contexts that don't support transparent PNGs. |
| `a3-logo-noPvtLtd-white.png` | **Recommended primary footer logo.** "A3 ASSOCIATES" only, all-white, transparent background. Use on the navy footer or any dark section. |
| `a3-logo-noPvtLtd-white-800w.png` | Same, pre-resized to 800px wide. |
| `a3-logo-full-color.png` | Full lockup including "(Pvt) Ltd.", full color, transparent background. Use only where the complete legal name is wanted. |
| `a3-logo-full-color-800w.png` | Same as above, pre-resized to 800px wide. |
| `a3-logo-full-color-on-white.png` | Full lockup on a flat white background (no transparency). |
| `a3-logo-full-white.png` | Full lockup, all-white version, transparent background — for dark sections, if the full legal name is wanted there. |
| `a3-logo-full-white-800w.png` | Same as above, pre-resized to 800px wide. |
| `a3-mark-full-color.png` | Icon-only mark (just the "A3" symbol, no wordmark at all), full color, transparent background, natural (non-square) aspect ratio. Use for small spaces, e.g. a mobile nav collapsed state. |
| `a3-mark-square-transparent.png` | Icon-only mark, padded to a square canvas, transparent background. Use for app icons, social media profile pictures, or anywhere a square asset is required. |
| `a3-mark-square-white-512.png` | Icon-only mark, square, all-white, transparent background, 512×512. Use for a square mark on dark backgrounds. |
| `favicon-32x32.png` | Standard favicon size. Use directly as `/favicon-32x32.png` or convert to `.ico`. |
| `favicon-16x16.png` | Standard favicon size (smaller browser tab variant). |
| `a3-favicon-128.png` / `a3-favicon-192.png` / `a3-favicon-256.png` / `a3-favicon-512.png` | Square, white-background icon mark at common app-icon/PWA-manifest sizes (Android home screen icons, Apple touch icons, web app manifest icons, etc.). |

## Recommended placement once scaffolded

```
public/
├── favicon-16x16.png
├── favicon-32x32.png
├── apple-touch-icon.png       # use a3-favicon-192.png, renamed
├── icon-512.png               # use a3-favicon-512.png, renamed (for manifest.json)
└── images/
    └── logo/
        ├── a3-logo-noPvtLtd-color.png    # navbar (light background)
        ├── a3-logo-noPvtLtd-white.png    # footer (navy background)
        ├── a3-logo-full-color.png        # optional: full legal name, used sparingly
        └── a3-mark-square-transparent.png
```

Reference the navbar/footer logos from `public/images/logo/`, and the
favicon/app-icon files directly from `public/` root (standard convention
most bundlers and browsers expect).

## Quality note

These were extracted from a 600 DPI rasterization of page 1 of the source
PDF, so the source logo is already crisp at the sizes generated here (the
full lockup is ~2269×1292px before any resizing). If you need it even
larger (e.g. a full-bleed hero banner), re-extract at a higher DPI from the
same source PDF rather than upscaling these PNGs, which will blur.
