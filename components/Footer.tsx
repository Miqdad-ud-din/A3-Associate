import Link from 'next/link'

// Footer shows only source-verified details. Head Office address + both emails
// are client-confirmed (05-NEW-CLIENT-DATA.md). Business hours and social
// handles remain unconfirmed (see CHECKLIST.md) and are intentionally omitted
// rather than shipped as dead links.
export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-petroleum-gradient-end text-white">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-gutter px-margin-mobile py-20 md:grid-cols-4 md:px-margin-desktop">
        <div className="space-y-6 md:col-span-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo/a3-logo-noPvtLtd-white.png"
            alt="A3 Associates"
            className="h-16 w-auto object-contain"
          />
          <p className="max-w-md font-open-sans text-body-md text-surface-variant/80">
            Your Trusted Partner in Energy Supply and Petroleum Trading —
            Connecting Refineries and Oil Marketing Companies to Businesses
            Across Pakistan.
          </p>
        </div>

        <div className="space-y-4">
          <h5 className="font-open-sans text-label-md font-bold uppercase tracking-widest text-tertiary-fixed">
            Quick Links
          </h5>
          <ul className="space-y-2 font-open-sans text-body-md">
            {[
              { href: '/about', label: 'About Us' },
              { href: '/products', label: 'Products' },
              { href: '/industries', label: 'Industries' },
              { href: '/contact', label: 'Contact' },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-surface-variant/80 transition-colors hover:text-tertiary-fixed"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-open-sans text-label-md font-bold uppercase tracking-widest text-tertiary-fixed">
            Contact Info
          </h5>
          <ul className="space-y-2 font-open-sans text-body-md">
            <li className="flex items-start gap-2 text-surface-variant/80">
              <span className="material-symbols-outlined text-[20px]">location_on</span>
              <address className="not-italic">
                <span className="block text-tertiary-fixed">Head Office</span>
                Suite 1, Mazzanine Floor, Dossal Plaza, Blue Area, Islamabad
              </address>
            </li>
            <li className="flex items-start gap-2 text-surface-variant/80">
              <span className="material-symbols-outlined text-[20px]">location_on</span>
              <address className="not-italic">
                <span className="block text-tertiary-fixed">Regional Office</span>
                TF-9A, Meradian Software Technology Park, Murree Rd, RWP near
                Rehmanabad Metro Station
              </address>
            </li>
            <li>
              <a
                href="mailto:info@a3associate.com"
                className="flex items-center gap-2 text-surface-variant/80 transition-colors hover:text-tertiary-fixed"
              >
                <span className="material-symbols-outlined text-[20px]">mail</span>
                info@a3associate.com
              </a>
            </li>
            <li>
              <a
                href="mailto:sales@a3associate.com"
                className="flex items-center gap-2 text-surface-variant/80 transition-colors hover:text-tertiary-fixed"
              >
                <span className="material-symbols-outlined text-[20px]">mail</span>
                sales@a3associate.com
              </a>
            </li>
            <li>
              {/* Display shows the confirmed brand domain; href still points to
                  the current host until the domain is verified live. */}
              <a
                href="https://a3associate.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-surface-variant/80 transition-colors hover:text-tertiary-fixed"
              >
                <span className="material-symbols-outlined text-[20px]">language</span>
                www.a3associate.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 px-margin-mobile py-8 md:flex-row md:px-margin-desktop">
        <span className="font-open-sans text-caption text-surface-variant/60">
          © 2025 A3 Associates SMC PVT LTD. All rights reserved.
        </span>
      </div>
    </footer>
  )
}
