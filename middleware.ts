import NextAuth from 'next-auth'
import { authConfig } from '@/auth.config'

// Edge middleware: uses only the edge-safe config (no DB) to enforce the
// `authorized` callback on /admin routes.
export default NextAuth(authConfig).auth

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
}
