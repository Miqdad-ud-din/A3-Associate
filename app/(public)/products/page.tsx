import type { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { siteImage, UNSPLASH, productImage } from '@/lib/public-image'

export const metadata: Metadata = {
  title: 'Product Portfolio | A3 Associates',
  description:
    'Explore A3 Associates’ full range of petroleum products — diesel, gasoline, LPG, furnace oil, jet fuel, bitumen, base oils, lubricants and more, with verified specifications.',
}

// ISR fallback; admin mutations call revalidatePath('/products') for fresh data.
export const revalidate = 60

type SpecRow = { label: string; value: string }

// product.specs is stored as JSON; coerce defensively to { label, value }[].
function readSpecs(value: unknown): SpecRow[] {
  if (!Array.isArray(value)) return []
  return value
    .map((row) => {
      const r = (row ?? {}) as Record<string, unknown>
      return { label: String(r.label ?? ''), value: String(r.value ?? '') }
    })
    .filter((r) => r.label !== '' || r.value !== '')
}

export default async function Products() {
  const products = await prisma.product.findMany({ orderBy: { sortOrder: 'asc' } })
  const heroImg = siteImage('images/hero/products', UNSPLASH.heroProducts)

  return (
    <div className="bg-surface text-on-surface">
      {/* Hero */}
      <section className="petroleum-gradient hero-clip relative flex min-h-[55vh] items-center justify-center overflow-hidden text-center">
        {heroImg && (
          <>
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${heroImg})` }}
            />
            <div className="petroleum-gradient absolute inset-0 opacity-80 mix-blend-multiply" />
            <div className="absolute inset-0 bg-petroleum-gradient-end/25" />
          </>
        )}
        <div className="geometric-overlay absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-3xl px-margin-mobile py-20">
          <h1 className="mb-4 font-montserrat text-display-lg-mobile text-white md:text-display-lg">
            Product Portfolio
          </h1>
          <p className="mx-auto max-w-2xl font-open-sans text-body-lg text-white/90">
            A comprehensive range of high-performance petroleum products, fuels,
            and industrial lubricants — engineered for reliability and efficiency
            across Pakistan&apos;s industries.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="petroleum-mesh py-section-padding">
        <div className="mx-auto max-w-7xl px-margin-mobile md:px-margin-desktop">
          <div className="mb-16 max-w-xl">
            <span className="mb-2 block font-open-sans text-label-md uppercase tracking-widest text-primary">
              Energy Solutions
            </span>
            <h2 className="font-montserrat text-headline-lg text-petroleum-gradient-end">
              Specifications &amp; Fuel Grades
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => {
              const specs = readSpecs(product.specs)
              // Admin-set image URL wins; otherwise fall back to a slug-named
              // file under public/images/products/, then the icon.
              const img = product.imageUrl?.trim() || productImage(product.slug)
              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-xl border-t-4 border-primary bg-white shadow-[0_4px_20px_rgba(27,42,78,0.08)] transition-all hover:-translate-y-2"
                >
                  {img && (
                    <div className="h-44 w-full overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    {!img && (
                      <div className="mb-6">
                        <div className="inline-flex rounded-lg bg-primary-container/10 p-3 text-primary">
                          <span className="material-symbols-outlined">{product.iconName}</span>
                        </div>
                      </div>
                    )}
                    <h3 className="mb-3 font-montserrat text-headline-md text-petroleum-gradient-end">
                      {product.name}
                    </h3>
                    <p className="mb-6 font-open-sans text-body-md leading-relaxed text-on-surface-variant">
                      {product.fullDescription}
                    </p>
                    {specs.length > 0 && (
                      <div className="mt-auto flex flex-wrap gap-2">
                        {specs.map((spec, i) => (
                          <span
                            key={i}
                            className="rounded-md bg-surface-container px-3 py-1.5 font-open-sans text-caption text-on-surface-variant"
                          >
                            <span className="font-semibold">{spec.label}:</span> {spec.value}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-petroleum-gradient-end py-section-padding text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-gutter px-margin-mobile text-center md:px-margin-desktop">
          <h2 className="font-montserrat text-headline-lg">Need Bulk Supply or a Specific Grade?</h2>
          <p className="max-w-2xl font-open-sans text-body-lg text-white/80">
            Our team can discuss specifications, volumes, and delivery tailored to
            your operations. Reach out and we&apos;ll get back to you within one
            business day.
          </p>
          <Link
            href="/contact"
            className="rounded-lg bg-tertiary-container px-8 py-4 font-open-sans text-label-md text-white shadow-lg transition-all hover:bg-tertiary"
          >
            Contact Our Team
          </Link>
        </div>
      </section>
    </div>
  )
}
