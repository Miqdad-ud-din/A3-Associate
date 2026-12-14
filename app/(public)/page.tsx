import type { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { siteImage, UNSPLASH, productImage } from '@/lib/public-image'
import AdvantagesSection from '@/components/AdvantagesSection'

export const metadata: Metadata = {
  title: 'A3 Associates | Energy Supply & Petroleum Trading',
  description:
    'A3 Associates — your trusted partner in energy supply and petroleum trading across Pakistan, connecting refineries and OMCs to industry.',
}

// Product/industry content is pulled live from the database so the public site
// reflects what's edited in the admin area. ISR fallback re-renders at most once
// a minute; admin mutations also call revalidatePath() for near-immediate updates.
export const revalidate = 60

export default async function Home() {
  const [featuredProducts, industryStrip, productCount, industryCount] =
    await Promise.all([
      prisma.product.findMany({ orderBy: { sortOrder: 'asc' }, take: 6 }),
      // Full set — the strip scrolls horizontally, so it shows every industry.
      prisma.industry.findMany({ orderBy: { sortOrder: 'asc' } }),
      prisma.product.count(),
      prisma.industry.count(),
    ])

  // Photography: a local file under /public wins, otherwise an Unsplash default.
  const heroImg = siteImage('images/hero/home', UNSPLASH.heroHome)
  const overviewImg = siteImage('images/sections/home-overview', UNSPLASH.homeOverview)

  return (
    <div className="bg-surface text-on-surface">
      {/* Hero */}
      <section className="petroleum-gradient hero-clip relative overflow-hidden">
        {heroImg && (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImg})` }}
          />
        )}
        {/* Left-anchored brand scrim: solid navy where the headline sits (white
            text stays well above WCAG AA), fading to a light tint on the right
            so the photo is clearly visible. */}
        <div className="absolute inset-0 bg-gradient-to-r from-petroleum-gradient-end via-petroleum-gradient-end/75 to-petroleum-gradient-end/15" />
        <div className="geometric-overlay absolute inset-0 opacity-25" />
        <div className="relative z-10 mx-auto flex min-h-[80vh] max-w-7xl flex-col justify-center px-margin-mobile py-24 md:px-margin-desktop">
          <div className="max-w-3xl space-y-6 text-white">
            <h1 className="font-montserrat text-display-lg-mobile leading-tight md:text-display-lg">
              Your Trusted Partner in{' '}
              <span className="text-primary-fixed">Energy Supply</span> and
              Petroleum Trading
            </h1>
            <p className="border-l-4 border-primary-fixed pl-6 font-open-sans text-body-lg text-white/90">
              Ensuring reliability and excellence across Pakistan&apos;s
              industrial landscape with dependable supply, transparent dealing,
              and efficient execution.
            </p>
          </div>
        </div>
        {/* Decorative rotated diamond */}
        <div className="pointer-events-none absolute -right-10 bottom-24 hidden h-64 w-64 rotate-45 border-[20px] border-primary-fixed/20 lg:block" />
      </section>

      {/* Story preview */}
      <section className="relative overflow-hidden bg-surface py-section-padding">
        <div className="geometric-overlay absolute inset-0" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-margin-mobile md:grid-cols-2 md:px-margin-desktop">
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-primary">
              <div className="h-[2px] w-12 bg-primary" />
              <span className="font-open-sans text-label-md uppercase tracking-widest">
                Overview
              </span>
            </div>
            <h2 className="font-montserrat text-headline-lg text-petroleum-gradient-end">
              Bridging the Energy Gap with Precision
            </h2>
            <p className="font-open-sans text-body-lg text-on-surface-variant">
              A3 Associates is a fuel supply chain company founded in 2025 to fix
              a problem that has quietly cost businesses for years: procurement
              that is messy, opaque, and expensive. We exist to make energy
              purchasing simple, transparent, and built for the long term.
            </p>
            <Link
              href="/about"
              className="group inline-flex items-center font-open-sans font-bold text-primary transition-colors hover:text-primary-container"
            >
              Learn more about our journey
              <span className="material-symbols-outlined ml-2 transition-transform group-hover:translate-x-1">
                chevron_right
              </span>
            </Link>
          </div>
          {/* Decorative panel — real photo if present, gradient/icon otherwise */}
          <div className="relative">
            <div className="absolute -left-4 -top-4 -z-10 h-24 w-24 rounded-lg bg-primary-container/10" />
            {overviewImg ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={overviewImg}
                alt="A3 Associates fuel supply operations"
                className="h-80 w-full rounded-xl border-4 border-white object-cover shadow-xl"
              />
            ) : (
              <div className="petroleum-gradient flex h-80 items-center justify-center rounded-xl border-4 border-white shadow-xl">
                <span
                  className="material-symbols-outlined text-[120px] text-white/30"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  oil_barrel
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-surface-container-low py-section-padding">
        <div className="mx-auto max-w-7xl px-margin-mobile md:px-margin-desktop">
          <div className="mb-16 space-y-4 text-center">
            <h2 className="font-montserrat text-headline-lg text-petroleum-gradient-end">
              Our Core Energy Portfolio
            </h2>
            <p className="mx-auto max-w-2xl font-open-sans text-body-md text-on-surface-variant">
              A comprehensive range of high-performance petroleum products for
              every industrial need.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => {
              // Same resolution as the Products page: admin image URL wins, then
              // a slug-named file, then the Material Symbols icon.
              const img = product.imageUrl?.trim() || productImage(product.slug)
              return (
                <Link
                  key={product.id}
                  href="/products"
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
                  <div className="flex flex-1 flex-col p-8">
                    {!img && (
                      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                        <span
                          className="material-symbols-outlined"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          {product.iconName}
                        </span>
                      </div>
                    )}
                    <h3 className="mb-3 font-montserrat text-headline-md text-petroleum-gradient-end">
                      {product.name}
                    </h3>
                    <p className="font-open-sans text-body-md text-on-surface-variant">
                      {product.shortDescription}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/products"
              className="inline-flex items-center font-open-sans font-bold text-primary transition-colors hover:text-primary-container"
            >
              View the full portfolio
              <span className="material-symbols-outlined ml-2">chevron_right</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose A3 Associates — shared USP grid (also used on About) */}
      <AdvantagesSection
        heading="Why Choose A3 Associates"
        subheading="Eight reasons Pakistan's industries trust us for their energy supply."
      />

      {/* Industries strip */}
      <section className="relative overflow-hidden bg-petroleum-gradient-end py-16 text-white">
        <div className="relative z-10 mx-auto max-w-7xl px-margin-mobile md:px-margin-desktop">
          <h4 className="mb-12 text-center font-open-sans text-label-md uppercase tracking-[0.2em] opacity-60">
            Serving Diverse Industries
          </h4>
          <div className="hide-scrollbar flex items-center justify-between gap-12 overflow-x-auto py-4">
            {industryStrip.map((industry) => (
              <Link
                key={industry.id}
                href="/industries"
                className="flex min-w-[140px] flex-col items-center gap-4 transition-transform hover:scale-110"
              >
                <span className="material-symbols-outlined text-4xl text-primary-fixed">
                  {industry.iconName}
                </span>
                <span className="text-center font-open-sans text-label-md">
                  {industry.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
        <div className="absolute -right-10 top-0 h-full w-40 skew-x-12 bg-primary-container/10" />
      </section>

      {/* Stats */}
      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-2 gap-12 text-center lg:grid-cols-4">
            <Stat icon="calendar_month" value="Est. 2025" label="Founded" />
            <Stat icon="inventory_2" value={`${productCount}+`} label="Premium Products" />
            <Stat icon="groups" value={`${industryCount}+`} label="Industries Served" />
            <Stat
              icon="map"
              value="Pakistan-wide"
              label="Supply Reach"
              sub="Islamabad HQ · Rawalpindi Office"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface-container py-24">
        <div className="mx-auto max-w-7xl px-margin-mobile text-center md:px-margin-desktop">
          <h2 className="mb-8 font-montserrat text-headline-lg text-petroleum-gradient-end">
            Ready to Fuel Your Business?
          </h2>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/products"
              className="rounded-lg bg-primary px-10 py-4 font-open-sans text-label-md text-white shadow-lg transition-all hover:bg-on-primary-container"
            >
              Our Products
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border-2 border-primary px-10 py-4 font-open-sans text-label-md text-primary transition-all hover:bg-primary hover:text-white"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

function Stat({
  icon,
  value,
  label,
  sub,
}: {
  icon: string
  value: string
  label: string
  sub?: string
}) {
  return (
    <div className="border-outline-variant/30 p-8 lg:border-r lg:last:border-0">
      <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/5 text-primary">
        <span
          className="material-symbols-outlined text-3xl"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          {icon}
        </span>
      </div>
      <div className="mb-2 font-montserrat text-4xl font-extrabold text-petroleum-gradient-end md:text-5xl">
        {value}
      </div>
      <div className="font-open-sans text-label-md uppercase tracking-wider text-on-surface-variant">
        {label}
      </div>
      {sub && (
        <div className="mt-1 font-open-sans text-caption text-on-surface-variant/70">
          {sub}
        </div>
      )}
    </div>
  )
}
