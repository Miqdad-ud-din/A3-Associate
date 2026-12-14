# Site images

Drop your photos here using the **exact base names** below. Any of these
extensions work: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`.

Until a file exists, the page automatically falls back to its brand-gradient /
icon placeholder — nothing breaks. The photo appears on the next build/deploy
once the file is added. (Mechanism: `lib/public-image.ts`.)

## Hero backgrounds (wide, landscape)

Used full-bleed behind the page hero, under a brand-tinted dark overlay, so
**busy or bright photos are fine** — pick strong, on-brand imagery. Recommended
size ~1920×1080 (16:9) or larger, landscape.

| File | Page |
|---|---|
| `hero/home.jpg`       | Home hero |
| `hero/about.jpg`      | About hero |
| `hero/products.jpg`   | Products hero |
| `hero/industries.jpg` | Industries hero |

## Decorative section panels (shown as-is, no overlay)

These are shown **without** a darkening overlay, so choose clean, well-lit
photos. Cropped to fill the panel (`object-cover`).

| File | Where | Shape |
|---|---|---|
| `sections/home-overview.jpg` | Home "Bridging the Energy Gap" panel | landscape (~4:3), fills an h-80 box |
| `sections/about-story.jpg`   | About "Our Story" panel               | square (1:1) |

## Per-product photos (Products page cards)

There are two ways to give a product a photo, checked in this order:

1. **Admin → Products → Image URL** (preferred). Paste a hosted image URL; it
   shows immediately, no redeploy. This wins over a file dropped here.
2. **A file in `products/`** named after the product **slug** (table below).

If neither is set, the card falls back to its Material Symbols icon. Landscape,
~800×450 (16:9) works well.

| File | Product |
|---|---|
| `products/high-speed-diesel.jpg`      | High-Speed Diesel (HSD) |
| `products/motor-gasoline.jpg`         | Motor Gasoline (MS / Petrol) |
| `products/lpg.jpg`                    | Liquefied Petroleum Gas (LPG) |
| `products/furnace-oil.jpg`            | Furnace Oil (FO) |
| `products/light-diesel-oil.jpg`       | Light Diesel Oil (LDO) |
| `products/jet-fuel.jpg`               | Jet Fuel (Jet A-1) |
| `products/kerosene-oil.jpg`           | Kerosene Oil (SKO) |
| `products/bitumen-asphalt.jpg`        | Bitumen / Asphalt |
| `products/base-oils.jpg`              | Base Oils |
| `products/lubricants-greases.jpg`     | Lubricants & Greases |
| `products/naphtha.jpg`                | Naphtha |
| `products/mineral-turpentine-oil.jpg` | Mineral Turpentine Oil (MTO) |

## Suggested subjects

Refineries, fuel storage tanks/terminals, fuel tankers/trucks, fuel stations,
industrial/petroleum operations. Make sure you have the rights to use them
(licensed or your own) before launch.
