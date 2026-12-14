/** @type {import('next').NextConfig} */
const nextConfig = {
  // Deployed on Vercel, which builds and runs the app on its own managed
  // infrastructure — no custom server or standalone output needed.

  // Product/hero photos are remote (Unsplash) and rendered with plain <img>, so
  // no Image Optimization config is needed. If you later switch to next/image,
  // add the remote hosts here.

  // Convenience redirects for common guesses at the admin URL. The real
  // dashboard lives at /admin — `app/admin/(dashboard)/page.tsx` sits in a
  // route GROUP, and parentheses contribute no URL segment, so there is no
  // /dashboard route to hit. These turn those 404s into redirects.
  //
  // 308 (permanent) is cached hard by browsers, which is what we want for
  // fixed vanity paths. Switch a given entry to `permanent: false` (307) if
  // that path might ever become a real page.
  async redirects() {
    return [
      { source: '/dashboard', destination: '/admin', permanent: true },
      // Mirrors sub-paths too: /dashboard/products -> /admin/products.
      { source: '/dashboard/:path*', destination: '/admin/:path*', permanent: true },
      { source: '/admin-panel', destination: '/admin', permanent: true },
      { source: '/cms', destination: '/admin', permanent: true },
      // The sign-in page is namespaced under /admin; /login is a common guess.
      { source: '/login', destination: '/admin/login', permanent: true },
    ]
  },
}

export default nextConfig
