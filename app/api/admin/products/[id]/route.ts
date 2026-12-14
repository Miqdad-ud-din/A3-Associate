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

type RouteContext = { params: Promise<{ id: string }> }

// PUT /api/admin/products/:id — update a product.
export async function PUT(request: Request, { params }: RouteContext) {
  const denied = await requireAdmin()
  if (denied) return denied

  const { id } = await params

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
    const product = await prisma.product.update({
      where: { id },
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
    return NextResponse.json({ product })
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        return NextResponse.json({ error: 'Product not found.' }, { status: 404 })
      }
      if (error.code === 'P2002') {
        return NextResponse.json(
          { error: `A product with the slug "${slug}" already exists. Use a different name.` },
          { status: 409 },
        )
      }
    }
    console.error('Failed to update product:', error)
    return NextResponse.json({ error: 'Failed to update product.' }, { status: 500 })
  }
}

// DELETE /api/admin/products/:id
export async function DELETE(_request: Request, { params }: RouteContext) {
  const denied = await requireAdmin()
  if (denied) return denied

  const { id } = await params

  try {
    await prisma.product.delete({ where: { id } })
    revalidatePublicContent()
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Product not found.' }, { status: 404 })
  }
}
