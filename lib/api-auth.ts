import { NextResponse } from 'next/server'
import { auth } from '@/auth'

// Defense-in-depth guard for /api/admin/* route handlers. middleware.ts already
// gates these paths via the `authorized` callback, but calling this at the top
// of each handler means the DB is never touched if (somehow) an unauthenticated
// request reaches the handler. Returns a 401 response to short-circuit, or null
// when the caller may proceed.
export async function requireAdmin(): Promise<NextResponse | null> {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  return null
}
