import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

// Shared chrome for the public marketing site. Lives in a route group so it
// wraps the 5 public pages (/, /about, /products, /industries, /contact)
// without affecting the /admin area, which has its own layout.
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Keyboard/screen-reader skip link: hidden until focused, lets users
          jump past the fixed nav straight to page content. */}
      <a
        href="#main-content"
        className="sr-only z-[60] rounded bg-primary px-4 py-2 font-open-sans text-label-md text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className="pt-20 focus-visible:outline-none focus-visible:shadow-none"
      >
        {children}
      </main>
      <Footer />
    </>
  )
}
