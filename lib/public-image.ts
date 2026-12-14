import { existsSync } from 'fs'
import { join } from 'path'

// Common raster/web image extensions, in preference order. Lets pages reference
// an image by base name (no extension) so a .jpg, .png, or .webp all work.
const EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.avif']

/**
 * Resolve a public image by base path (no extension) to its URL, or null if no
 * matching file exists under /public yet.
 *
 * Used by the marketing pages so hero/section photography is *optional*: until
 * the client drops a real photo into public/images/..., the page falls back to
 * its brand-gradient/icon placeholder instead of showing a broken image. Once a
 * file with the expected name is added, the photo appears on the next build.
 *
 * Runs on the server only (it touches the filesystem). For the statically
 * generated public pages this resolves at build time.
 *
 * @example publicImage('images/hero/home') // -> '/images/hero/home.jpg' | null
 */
export function publicImage(basePathNoExt: string): string | null {
  const clean = basePathNoExt.replace(/^\/+/, '')
  for (const ext of EXTENSIONS) {
    const rel = clean + ext
    if (existsSync(join(process.cwd(), 'public', rel))) {
      return '/' + rel
    }
  }
  return null
}

// Curated, license-free Unsplash photos (each verified to resolve) used as the
// default imagery until the client supplies their own files. Hotlinked from
// Unsplash's CDN — fine for now; for a fully self-hosted launch, download these
// and drop them into public/images/ under the documented names (see
// public/images/README.md), which then take precedence automatically.
const unsplash = (id: string, w = 1920) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const UNSPLASH = {
  heroHome: unsplash('1646191673580-7160942ac198'),
  heroAbout: unsplash('1611581372056-30cf28a7bd2e'),
  heroProducts: unsplash('1602056820935-316884c035f8'),
  heroIndustries: unsplash('1516937941344-00b4e0337589'),
  heroContact: unsplash('1566221857770-508d35ee6220'),
  homeOverview: unsplash('1516199423456-1f1e91b06f25', 1200),
  aboutStory: unsplash('1624771002998-4aadfd43e7c4', 1200),
} as const

/**
 * Resolve a page image: a local file under /public (by base name, no
 * extension) if one exists, otherwise the supplied fallback URL (an UNSPLASH
 * default). Always returns a usable src.
 */
export function siteImage(localBasePathNoExt: string, fallback: string): string {
  return publicImage(localBasePathNoExt) ?? fallback
}

/**
 * Per-product photo, looked up by the product's slug at
 * public/images/products/<slug>.<ext>, or null if none has been added yet (the
 * product card then falls back to its Material Symbols icon). Drop a slug-named
 * image to give a product its own picture — see public/images/README.md.
 */
export function productImage(slug: string): string | null {
  return publicImage(`images/products/${slug}`)
}
