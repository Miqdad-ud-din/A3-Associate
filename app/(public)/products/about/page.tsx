import type { Metadata } from 'next'
import Link from 'next/link'
import { siteImage, UNSPLASH } from '@/lib/public-image'
import AdvantagesSection from '@/components/AdvantagesSection'

export const metadata: Metadata = {
  title: 'About Us | A3 Associates',
  description:
    'A3 Associates bridges the gap in Pakistan’s energy supply chain — connecting refineries and oil marketing companies to businesses through dependable supply, transparent dealing, and efficient execution.',
}

// All content here is static and taken verbatim (lightly copy-edited) from
// 02-CONTENT-VERIFIED.md. It is the company's stable story/mission/vision/values
// — not the kind of thing edited day to day — so it is intentionally NOT stored
// in the database. Flagged to the client; can be moved into an editable model
// later if they want to manage it from the admin area.

const VALUES = [
  {
    icon: 'gavel',
    name: 'Integrity',
    description: 'We conduct business honestly, transparently, and professionally.',
  },
  {
    icon: 'verified',
    name: 'Reliability',
    description: 'We honor our commitments and ensure dependable supply for our clients.',
  },
  {
    icon: 'handshake',
    name: 'Partnership',
    description:
      'We believe long-term relationships create sustainable value for everyone involved.',
  },
  {
    icon: 'speed',
    name: 'Efficiency',
    description: 'We continuously improve processes to deliver faster and better solutions.',
  },
  {
    icon: 'trending_up',
    name: 'Growth',
    description:
      'We embrace opportunities that drive progress for our clients, partners, and the communities we serve.',
  },
]

// "How We Operate" pillars — exact copy from 05-NEW-CLIENT-DATA.md section 3.
const PILLARS = [
  {
    icon: 'local_shipping',
    name: 'Bulk Sourcing',
    description:
      'Purchased directly from refineries, OMCs, and import-based fuel companies.',
  },
  {
    icon: 'groups',
    name: 'Aggregated Access',
    description: 'Smaller companies get bulk-tier pricing on smaller volumes.',
  },
  {
    icon: 'gps_fixed',
    name: 'Trackable Supply',
    description: 'Every shipment is monitored and visible end-to-end.',
  },
  {
    icon: 'visibility',
    name: 'Transparent Process',
    description: 'No hidden mark-ups, no guesswork — just clear terms.',
  },
]

// 8-step order fulfillment flow (05-NEW-CLIENT-DATA.md section 4).
const PROCESS_STEPS = [
  'Client Requirement',
  'Quotation',
  'Order Confirmation',
  'Depot Allocation',
  'Loading',
  'Transportation',
  'Delivery',
  'Invoice & Support',
]

export default function About() {
  // Photography: a local file under /public wins, otherwise an Unsplash default.
  const heroImg = siteImage('images/hero/about', UNSPLASH.heroAbout)
  const storyImg = siteImage('images/sections/about-story', UNSPLASH.aboutStory)

  return (
    <div className="bg-surface text-on-surface">
      {/* Hero */}
      <section className="petroleum-gradient hero-clip relative flex min-h-[55vh] items-center overflow-hidden">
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
        {/* Left-anchored scrim for WCAG AA contrast on white text over the
            gradient's pure-teal corner — see CHECKLIST.md and the Home hero. */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-margin-mobile py-20 md:px-margin-desktop">
          <div className="max-w-2xl">
            <h1 className="mb-6 font-montserrat text-display-lg-mobile text-white md:text-display-lg">
              About A3 Associates
            </h1>
            <div className="mb-8 h-1.5 w-24 bg-primary-container" />
            <p className="font-open-sans text-body-lg text-white/90">
              Bridging the gap in Pakistan&apos;s energy supply chain with
              integrity, reliability, and industrial efficiency.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are — exact verified copy (05-NEW-CLIENT-DATA.md section 3) */}
      <section className="relative overflow-hidden bg-surface py-section-padding">
        <div className="geometric-overlay absolute inset-0" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-margin-mobile md:grid-cols-2 md:px-margin-desktop">
          <div className="space-y-6">
            <span className="font-open-sans text-label-md uppercase tracking-widest text-primary">
              Who We Are
            </span>
            <h2 className="font-montserrat text-headline-lg text-petroleum-gradient-end">
              Making Energy Purchasing Simple, Transparent, and Built to Last
            </h2>
            <div className="space-y-4 font-open-sans text-body-md text-on-surface-variant">
              <p>
                A3 Associates is a fuel supply chain company founded in 2025 to
                fix a problem that has quietly cost businesses for years:
                procurement that is messy, opaque, and expensive. We exist to
                make energy purchasing simple, transparent, and built for the
                long term.
              </p>
              <p>
                We work at the intersection of energy markets and modern supply
                chain thinking — combining bulk-buying power with
                technology-driven tracking, so every company we serve gets
                clarity, not confusion, on every barrel and every delivery.
              </p>
            </div>
          </div>
          <div className="relative">
            {storyImg ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={storyImg}
                alt="A3 Associates connecting refineries to Pakistani industry"
                className="aspect-square w-full rounded-xl border-t-4 border-primary object-cover shadow-2xl"
              />
            ) : (
              <div className="petroleum-gradient flex aspect-square items-center justify-center rounded-xl border-t-4 border-primary shadow-2xl">
                <span
                  className="material-symbols-outlined text-[140px] text-white/30"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  hub
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* The Problem We Solve — bold statement over dark navy */}
      <section className="bg-petroleum-gradient-end py-section-padding text-white">
        <div className="mx-auto max-w-4xl px-margin-mobile text-center md:px-margin-desktop">
          <span className="mb-6 block font-open-sans text-label-md uppercase tracking-widest text-primary-fixed">
            The Problem We Solve
          </span>
          <p className="font-montserrat text-headline-lg leading-snug">
            Most small and mid-sized companies buy fuel the hard way — fragmented
            purchases, inconsistent pricing, limited visibility into where their
            fuel comes from, and little to no leverage when it comes to cost. The
            result is higher prices, wasted time, and supply they cannot fully
            trust.
          </p>
          <p className="mt-8 font-montserrat text-headline-md font-semibold text-primary-fixed">
            A3 Associates was built to remove that mess entirely.
          </p>
        </div>
      </section>

      {/* How We Operate — intro copy + 2x2 pillar grid */}
      <section className="bg-surface py-section-padding">
        <div className="mx-auto max-w-7xl px-margin-mobile md:px-margin-desktop">
          <div className="mx-auto mb-16 max-w-3xl space-y-6 text-center">
            <span className="font-open-sans text-label-md uppercase tracking-widest text-primary">
              How We Operate
            </span>
            <div className="space-y-4 font-open-sans text-body-md text-on-surface-variant">
              <p>
                Our model is built on aggregation and access. We purchase fuel
                commodities in bulk directly from refineries, Oil Marketing
                Companies (OMCs), and import-based suppliers — securing the kind
                of pricing and supply security normally reserved for the largest
                industrial buyers.
              </p>
              <p>
                We then pass that advantage down to smaller companies, giving
                them access to bulk-level discounts on volumes that would never
                qualify for bulk pricing on their own.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.name}
                className="flex items-start gap-5 rounded-xl border-t-4 border-primary bg-white p-8 shadow-[0_4px_20px_rgba(27,42,78,0.08)] transition-all hover:-translate-y-2"
              >
                <div className="inline-flex shrink-0 rounded-lg bg-primary-container/10 p-3 text-primary">
                  <span className="material-symbols-outlined text-3xl">{pillar.icon}</span>
                </div>
                <div>
                  <h3 className="mb-2 font-montserrat text-headline-md text-petroleum-gradient-end">
                    {pillar.name}
                  </h3>
                  <p className="font-open-sans text-body-md text-on-surface-variant">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-petroleum-gradient-end py-section-padding text-white">
        <div className="mx-auto max-w-7xl px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            <div className="group rounded-xl border border-white/10 bg-white/5 p-12 backdrop-blur-sm transition-all hover:bg-white/10">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-lg bg-primary-container transition-transform group-hover:scale-110">
                <span
                  className="material-symbols-outlined text-4xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  rocket_launch
                </span>
              </div>
              <h3 className="mb-6 font-montserrat text-headline-lg">Our Mission</h3>
              <p className="font-open-sans leading-relaxed text-white/80">
                To deliver reliable energy solutions through efficient fuel
                sourcing, transparent business practices, and strong partnerships,
                enabling our clients to operate with confidence and continuity.
              </p>
            </div>
            <div className="group rounded-xl border border-white/10 bg-white/5 p-12 backdrop-blur-sm transition-all hover:bg-white/10">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-lg bg-tertiary-container transition-transform group-hover:scale-110">
                <span
                  className="material-symbols-outlined text-4xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  visibility
                </span>
              </div>
              <h3 className="mb-6 font-montserrat text-headline-lg">Our Vision</h3>
              <p className="font-open-sans leading-relaxed text-white/80">
                To become Pakistan&apos;s most trusted energy trading and supply
                company, connecting producers and consumers through a smarter,
                more efficient, and dependable energy ecosystem.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How We Deliver — 8-step order process. Vertical stepper on mobile,
          horizontal flow on md+. Steps from 05-NEW-CLIENT-DATA.md section 4. */}
      <section className="bg-surface-container-low py-section-padding">
        <div className="mx-auto max-w-7xl px-margin-mobile md:px-margin-desktop">
          <div className="mb-16 space-y-4 text-center">
            <h2 className="font-montserrat text-headline-lg text-petroleum-gradient-end">
              How We Deliver
            </h2>
            <p className="mx-auto max-w-2xl font-open-sans text-body-md text-on-surface-variant">
              From your first call to final invoice — a clear, trackable process
              every time.
            </p>
          </div>

          {/* Mobile: vertical timeline */}
          <ol className="mx-auto max-w-md space-y-0 md:hidden">
            {PROCESS_STEPS.map((step, i) => (
              <li key={step} className="flex gap-5">
                <div className="flex flex-col items-center">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-petroleum-gradient-start font-montserrat text-headline-md font-bold text-white">
                    {i + 1}
                  </span>
                  {i < PROCESS_STEPS.length - 1 && (
                    <span className="my-1 w-0.5 flex-1 bg-petroleum-gradient-start/40" />
                  )}
                </div>
                <span className="pb-8 pt-2.5 font-montserrat text-headline-md font-semibold text-petroleum-gradient-end">
                  {step}
                </span>
              </li>
            ))}
          </ol>

          {/* Desktop: horizontal step flow (two rows of four) */}
          <ol className="hidden md:grid md:grid-cols-4 md:gap-y-12">
            {PROCESS_STEPS.map((step, i) => (
              <li key={step} className="relative flex flex-col items-center px-2 text-center">
                {/* Connector line to the next step in the same row */}
                {(i + 1) % 4 !== 0 && i < PROCESS_STEPS.length - 1 && (
                  <span className="absolute left-1/2 top-7 -z-0 h-0.5 w-full bg-petroleum-gradient-start/40" />
                )}
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-petroleum-gradient-start font-montserrat text-headline-md font-bold text-white shadow-md">
                  {i + 1}
                </span>
                <span className="mt-4 font-montserrat text-[18px] font-semibold text-petroleum-gradient-end">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-surface py-section-padding">
        <div className="mx-auto max-w-7xl px-margin-mobile md:px-margin-desktop">
          <div className="mb-20 text-center">
            <h2 className="mb-4 font-montserrat text-headline-lg text-petroleum-gradient-end">
              Our Core Values
            </h2>
            <p className="mx-auto max-w-2xl font-open-sans text-body-md text-on-surface-variant">
              The principles that guide every transaction, partnership, and
              delivery we make.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-5">
            {VALUES.map((value) => (
              <div
                key={value.name}
                className="rounded-xl border-t-4 border-primary bg-white p-8 shadow-[0_4px_20px_rgba(27,42,78,0.08)] transition-all hover:-translate-y-2"
              >
                <span className="material-symbols-outlined mb-6 text-3xl text-primary">
                  {value.icon}
                </span>
                <h4 className="mb-3 font-montserrat text-[18px] font-semibold text-petroleum-gradient-end">
                  {value.name}
                </h4>
                <p className="font-open-sans text-caption text-on-surface-variant">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Advantages — same shared USP grid as the Home page, relabeled.
          Light-grey backdrop separates it from the white Core Values above. */}
      <AdvantagesSection
        heading="Our Advantages"
        subheading="Eight reasons Pakistan's industries trust us for their energy supply."
        className="bg-surface-container-low py-section-padding"
      />

      {/* Company Registration — client-confirmed legal details
          (05-NEW-CLIENT-DATA.md). Kept subtle; lends credibility to B2B buyers. */}
      <section className="bg-surface py-16">
        <div className="mx-auto max-w-7xl px-margin-mobile md:px-margin-desktop">
          <div className="rounded-xl border border-outline-variant/40 bg-surface-container-lowest p-8 md:p-10">
            <h2 className="mb-6 font-open-sans text-label-md uppercase tracking-widest text-primary">
              Company Registration
            </h2>
            <dl className="grid grid-cols-1 gap-x-12 gap-y-4 font-open-sans text-body-md sm:grid-cols-2">
              <div>
                <dt className="text-caption text-on-surface-variant">Company Name</dt>
                <dd className="text-petroleum-gradient-end">A3 Associates SMC PVT LTD</dd>
              </div>
              <div>
                <dt className="text-caption text-on-surface-variant">Incorporation No.</dt>
                <dd className="text-petroleum-gradient-end">0337105</dd>
              </div>
              <div>
                <dt className="text-caption text-on-surface-variant">NTN</dt>
                <dd className="text-petroleum-gradient-end">J091075</dd>
              </div>
              <div>
                <dt className="text-caption text-on-surface-variant">Head Office</dt>
                <dd className="text-petroleum-gradient-end">
                  Suite 1, Mazzanine Floor, Dossal Plaza, Blue Area, Islamabad
                </dd>
              </div>
            </dl>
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
