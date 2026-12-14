// Shared "Why A3 Associates" USP grid — the 8 client-confirmed selling points
// (05-NEW-CLIENT-DATA.md section 2). Used on both the Home page ("Why Choose
// A3 Associates") and the About page ("Our Advantages"); the heading/subheading
// and section background are passed in so the two pages read differently while
// the data and card pattern stay in one place.

// Titles are self-explanatory, so each card carries an icon + title only.
const USPS = [
  { icon: 'hub', title: 'Multiple OMC Network' },
  { icon: 'warehouse', title: 'Access to Major Depots Across Pakistan' },
  { icon: 'handshake', title: 'Competitive Commercial Terms' },
  { icon: 'inventory', title: 'Reliable Product Availability' },
  { icon: 'bolt', title: 'Fast Order Processing' },
  { icon: 'support_agent', title: 'Dedicated Client Support' },
  { icon: 'factory', title: 'Industrial & Retail Supply Solutions' },
  { icon: 'receipt_long', title: 'Transparent Documentation & Invoicing' },
]

export default function AdvantagesSection({
  heading,
  subheading,
  // Defaults to the Home treatment; About overrides with a light-grey backdrop
  // so it separates from the white Core Values section above it.
  className = 'bg-surface py-section-padding',
}: {
  heading: string
  subheading: string
  className?: string
}) {
  return (
    <section className={className}>
      <div className="mx-auto max-w-7xl px-margin-mobile md:px-margin-desktop">
        <div className="mb-16 space-y-4 text-center">
          <h2 className="font-montserrat text-headline-lg text-petroleum-gradient-end">
            {heading}
          </h2>
          <p className="mx-auto max-w-2xl font-open-sans text-body-md text-on-surface-variant">
            {subheading}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
          {USPS.map((usp) => (
            <div
              key={usp.title}
              className="group flex flex-col items-start gap-4 rounded-xl border-t-4 border-primary bg-white p-6 shadow-[0_4px_20px_rgba(27,42,78,0.08)] transition-all hover:-translate-y-2"
            >
              <div className="inline-flex rounded-lg bg-primary-container/10 p-3 text-primary">
                <span className="material-symbols-outlined text-3xl">{usp.icon}</span>
              </div>
              <h3 className="font-montserrat text-[18px] font-semibold leading-snug text-petroleum-gradient-end">
                {usp.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
