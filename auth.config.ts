import type { NextAuthConfig } from 'next-auth'
import { NextResponse } from 'next/server'

// Edge-safe Auth.js config (no Prisma / bcrypt / Node APIs).
// Imported by middleware.ts, which runs on the Edge runtime, AND spread into
// the full Node config in auth.ts. Keep this file free of DB access.
export const authConfig = {
  // Trust the deployment host header. On Vercel this lets Auth.js resolve the
  // callback URL from the request without a hardcoded AUTH_URL (Vercel sets the
  // host); it also covers any reverse-proxy setup. Safe because the host is ours.
  trustHost: true,
  session: { strategy: 'jwt' },
  pages: {
    signIn: '/admin/login',
  },
  callbacks: {
    // Gate every /admin and /api/admin route (except the login page) behind a
    // session. For pages, returning false redirects to pages.signIn
    // (/admin/login). For /api/admin/* we instead return a bare 401 JSON —
    // a fetch() client can't follow an HTML login redirect, so it should see
    // a real 401. (The callback may return a boolean or a Response in v5.)
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user
      const path = nextUrl.pathname
      const isApiAdmin = path.startsWith('/api/admin')
      const isProtected = path.startsWith('/admin') || isApiAdmin
      const isOnLogin = path === '/admin/login'

      if (isProtected && !isOnLogin) {
        if (isLoggedIn) return true
        if (isApiAdmin) {
          return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }
        return false
      }
      return true
    },
  },
  providers: [], // real providers are added in auth.ts (Node runtime)
} satisfies NextAuthConfig
