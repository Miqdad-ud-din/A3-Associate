import { NextResponse } from 'next/server'
import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/api-auth'
import {
  asInt,
  asString,
  normalizeSpecs,
  revalidatePublicContent,
  slugify,
} from '@/lib/admin-content'

export const runtime = 'nodejs'

// GET /api/admin/products — all products, in display order.
export async function GET() {
  const denied = await requireAdmin()
  if (denied) return denied

  const products = await prisma.product.findMany({ orderBy: { sortOrder: 'asc' } })
  return NextResponse.json({ products })
}

// POST /api/admin/products — create a product.
// Body: { name, shortDescription, fullDescription, specs, iconName, sortOrder }
// (slug is derived from name automatically).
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
  const shortDescription = asString(body.shortDescription)
  const fullDescription = asString(body.fullDescription)
  const iconName = asString(body.iconName)
  const imageUrl = asString(body.imageUrl)

  if (!name || !shortDescription || !fullDescription || !iconName) {
    return NextResponse.json(
      { error: 'name, shortDescription, fullDescription, and iconName are required.' },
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
    const product = await prisma.product.create({
      data: {
        slug,
        name,
        shortDescription,
        fullDescription,
        specs: normalizeSpecs(body.specs),
        iconName,
        imageUrl: imageUrl || null,
        sortOrder: asInt(body.sortOrder),
      },
    })
    revalidatePublicContent()
    return NextResponse.json({ product }, { status: 201 })
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      return NextResponse.json(
        { error: `A product with the slug "${slug}" already exists. Use a different name.` },
        { status: 409 },
      )
    }
    console.error('Failed to create product:', error)
    return NextResponse.json({ error: 'Failed to create product.' }, { status: 500 })
  }
}
