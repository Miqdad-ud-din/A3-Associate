import type { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { siteImage, UNSPLASH } from '@/lib/public-image'
import RevealOnScroll from '@/components/RevealOnScroll'

export const metadata: Metadata = {
  title: 'Industries We Serve | A3 Associates',
  description:
    'A3 Associates delivers specialized petroleum and energy solutions across Pakistan — from transportation and manufacturing to power generation, textiles, cement, and more.',
}

// ISR fallback; admin mutations call revalidatePath('/industries') for fresh data.
export const revalidate = 60

export default async function Industries() {
  const industries = await prisma.industry.findMany({ orderBy: { sortOrder: 'asc' } })
  const heroImg = siteImage('images/hero/industries', UNSPLASH.heroIndustries)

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
          <h1 className="mb-6 font-montserrat text-display-lg-mobile text-white md:text-display-lg">
            Industries We Serve
          </h1>
          <div className="mx-auto h-1.5 w-24 rounded-full bg-tertiary-container" />
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-7xl px-margin-mobile py-section-padding md:px-margin-desktop">
        <div className="grid items-center gap-gutter md:grid-cols-2">
          <h2 className="border-l-4 border-primary pl-6 font-montserrat text-headline-lg text-petroleum-gradient-end">
            Fueling Growth Across Pakistan&apos;s Industrial Landscape
          </h2>
          <div>
            <p className="mb-4 font-open-sans text-body-lg text-on-surface-variant">
              A3 Associates delivers specialized petroleum solutions to
              the most demanding sectors across Pakistan. We understand that every
              industry has unique operational demands and regulatory environments.
            </p>
            <p className="font-open-sans text-body-md text-on-surface-variant/80">
              From high-speed transport fleets to high-temperature industrial
              furnaces, our supply network helps partners maintain uninterrupted
              productivity with fuel that meets quality standards.
            </p>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="relative overflow-hidden bg-surface-container-low py-section-padding">
        <div className="mx-auto max-w-7xl px-margin-mobile md:px-margin-desktop">
          <div className="mb-16 text-center">
            <span className="mb-2 block font-open-sans text-label-md uppercase tracking-widest text-primary">
              Our Expertise
            </span>
            <h3 className="font-montserrat text-headline-lg text-petroleum-gradient-end">
              Sector-Specific Solutions
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {industries.map((industry, i) => (
              <RevealOnScroll key={industry.id} index={i} className="h-full">
                <article className="group h-full rounded-xl border-t-4 border-primary bg-white p-8 shadow-[0_4px_20px_rgba(27,42,78,0.08)] transition-all duration-300 hover:-translate-y-2">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-surface-container transition-colors group-hover:bg-primary">
                    <span className="material-symbols-outlined text-primary group-hover:text-white">
                      {industry.iconName}
                    </span>
                  </div>
                  <h4 className="mb-2 font-montserrat text-[18px] font-semibold text-petroleum-gradient-end">
                    {industry.name}
                  </h4>
                  <p className="font-open-sans text-caption leading-relaxed text-on-surface-variant">
                    {industry.description}
                  </p>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-margin-mobile text-center md:px-margin-desktop">
          <h2 className="mb-8 font-montserrat text-headline-lg text-petroleum-gradient-end">
            Don&apos;t see your sector? We likely supply it.
          </h2>
          <Link
            href="/contact"
            className="inline-block rounded-lg bg-tertiary-container px-10 py-4 font-open-sans text-label-md text-white shadow-lg transition-all hover:bg-tertiary"
          >
            Talk to Our Team
          </Link>
        </div>
      </section>
    </div>
  )
}
