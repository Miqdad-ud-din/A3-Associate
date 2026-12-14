import type { Metadata } from 'next'
import ContactForm from './ContactForm'
import { siteImage, UNSPLASH } from '@/lib/public-image'

export const metadata: Metadata = {
  title: 'Contact Us | A3 Associates',
  description:
    'Get in touch with A3 Associates for reliable energy supply and petroleum trading across Pakistan.',
}

// Only verified contact details are shown. Head/Regional office addresses and
// both emails are client-confirmed (05-NEW-CLIENT-DATA.md). The Stitch mockup's
// map card (fabricated Karachi address), FAQ ("international trade across global
// corridors"), "24/7 industrial hotline", and "Access Client Portal" are
// intentionally omitted — flagged in 03-CONTENT-FLAGS.md / CHECKLIST.md as
// unverified or fabricated and pending client confirmation.

const cardShadow = 'shadow-[0_4px_20px_rgba(27,42,78,0.08)]'

export default function Contact() {
  const heroImg = siteImage('images/hero/contact', UNSPLASH.heroContact)

  return (
    <div className="bg-surface text-on-surface">
      {/* Hero */}
      <section className="relative overflow-hidden bg-petroleum-gradient-end px-margin-mobile pb-32 pt-16 md:px-margin-desktop">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImg})` }}
        />
        {/* Brand-tinted, darkened overlay keeps white text legible over the photo. */}
        <div className="petroleum-gradient absolute inset-0 opacity-80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-petroleum-gradient-end/30" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <span className="mb-4 block font-open-sans text-label-md uppercase tracking-widest text-primary-fixed">
            Connect with Excellence
          </span>
          <h1 className="mb-6 max-w-2xl font-montserrat text-display-lg-mobile text-white md:text-display-lg">
            Get in Touch
          </h1>
          <p className="max-w-xl font-open-sans text-body-lg text-white/80">
            Ready to optimize your energy supply chain? Our team is available to
            discuss your requirements and provide tailored petroleum solutions.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto -mt-20 max-w-7xl px-margin-mobile pb-section-padding md:px-margin-desktop">
        <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
          {/* Form card */}
          <div
            className={`lg:col-span-7 rounded-lg border-t-4 border-primary bg-surface-container-lowest p-8 md:p-10 ${cardShadow}`}
          >
            <h2 className="mb-2 font-montserrat text-headline-lg text-petroleum-gradient-end">
              Send us a Message
            </h2>
            <p className="mb-8 font-open-sans text-body-md text-on-surface-variant">
              We usually respond within one business day.
            </p>
            <ContactForm />
          </div>

          {/* Verified contact info */}
          <div className="lg:col-span-5">
            <div className="rounded-lg bg-petroleum-gradient-end p-8 text-white md:p-10">
              <h3 className="mb-8 font-montserrat text-headline-md">
                Contact Information
              </h3>
              <div className="space-y-8">
                <InfoRow icon="location_on" label="Head Office">
                  <address className="not-italic text-body-md text-white/90">
                    Suite 1, Mazzanine Floor, Dossal Plaza, Blue Area, Islamabad
                  </address>
                </InfoRow>
                <InfoRow icon="location_on" label="Regional Office">
                  <address className="not-italic text-body-md text-white/90">
                    TF-9A, Meradian Software Technology Park, Murree Rd, RWP near
                    Rehmanabad Metro Station
                  </address>
                </InfoRow>
                <InfoRow icon="mail" label="General Inquiries">
                  <a
                    href="mailto:info@a3associate.com"
                    className="text-body-md transition-colors hover:text-primary-fixed"
                  >
                    info@a3associate.com
                  </a>
                </InfoRow>
                <InfoRow icon="mail" label="Sales Inquiries">
                  <a
                    href="mailto:sales@a3associate.com"
                    className="text-body-md transition-colors hover:text-primary-fixed"
                  >
                    sales@a3associate.com
                  </a>
                </InfoRow>
                <InfoRow icon="language" label="Visit Website">
                  <a
                    href="https://a3associate.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-body-md transition-colors hover:text-primary-fixed"
                  >
                    www.a3associate.com
                  </a>
                </InfoRow>
              </div>

              {/* Real Google Map embed goes here once domain is live.
                  The previous map image was keyed to a fabricated Karachi
                  address and has been removed (05-NEW-CLIENT-DATA.md). */}
              <div className="mt-8 flex h-40 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-center">
                <span className="px-6 font-open-sans text-caption text-white/50">
                  Map coming soon
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: string
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="rounded bg-white/10 p-3">
        <span className="material-symbols-outlined text-primary-fixed">{icon}</span>
      </div>
      <div>
        <p className="font-open-sans text-label-md text-primary-fixed">{label}</p>
        {children}
      </div>
    </div>
  )
}
