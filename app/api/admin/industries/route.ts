import { NextResponse } from 'next/server'
import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/api-auth'
import { asInt, asString, revalidatePublicContent, slugify } from '@/lib/admin-content'

export const runtime = 'nodejs'

// GET /api/admin/industries — all industries, in display order.
export async function GET() {
  const denied = await requireAdmin()
  if (denied) return denied

  const industries = await prisma.industry.findMany({ orderBy: { sortOrder: 'asc' } })
  return NextResponse.json({ industries })
}

// POST /api/admin/industries — create an industry.
// Body: { name, description, iconName, sortOrder } (slug derived from name).
export async function POST(request: Request) {
  const denied = await requireAdmin()
  if (denied) return denied

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const name = asString(body.name)
  const description = asString(body.description)
  const iconName = asString(body.iconName)

  if (!name || !description || !iconName) {
    return NextResponse.json(
      { error: 'name, description, and iconName are required.' },
      { status: 400 },
    )
  }

  const slug = slugify(name)
  if (!slug) {
    return NextResponse.json(
      { error: 'name must contain at least one letter or number.' },
      { status: 400 },
    )
  }

  try {
    const industry = await prisma.industry.create({
      data: { slug, name, description, iconName, sortOrder: asInt(body.sortOrder) },
    })
    revalidatePublicContent()
    return NextResponse.json({ industry }, { status: 201 })
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      return NextResponse.json(
        { error: `An industry with the slug "${slug}" already exists. Use a different name.` },
        { status: 409 },
      )
    }
    console.error('Failed to create industry:', error)
    return NextResponse.json({ error: 'Failed to create industry.' }, { status: 500 })
  }
}
