import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// Public, read-only products feed. `force-static` + `revalidate` opts this GET
// Route Handler into Next's full-route cache (GET handlers are uncached by
// default in Next 15), so the DB is hit at most once per 5 minutes.
export const runtime = 'nodejs'
export const dynamic = 'force-static'
export const revalidate = 300

// GET /api/products — all products, ordered by sortOrder.
export async function GET() {
  const products = await prisma.product.findMany({ orderBy: { sortOrder: 'asc' } })
  return NextResponse.json({ products })
}
