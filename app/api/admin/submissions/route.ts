import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/api-auth'

// Prisma requires the Node.js runtime (not Edge).
export const runtime = 'nodejs'

// GET /api/admin/submissions — all contact submissions, newest first.
export async function GET() {
  const denied = await requireAdmin()
  if (denied) return denied

  const submissions = await prisma.contactSubmission.findMany({
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json({ submissions })
}
