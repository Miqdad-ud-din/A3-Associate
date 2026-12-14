import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// Public, read-only industries feed. Same caching as /api/products: cached and
// revalidated every 5 minutes so the DB is hit at most once per window.
export const runtime = 'nodejs'
export const dynamic = 'force-static'
export const revalidate = 300

// GET /api/industries — all industries, ordered by sortOrder.
export async function GET() {
  const industries = await prisma.industry.findMany({ orderBy: { sortOrder: 'asc' } })
  return NextResponse.json({ industries })
}
