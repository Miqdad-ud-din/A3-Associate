import { NextResponse } from 'next/server'
import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/api-auth'
import { asInt, asString, revalidatePublicContent, slugify } from '@/lib/admin-content'

export const runtime = 'nodejs'

type RouteContext = { params: Promise<{ id: string }> }

// PUT /api/admin/industries/:id — update an industry.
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
    const industry = await prisma.industry.update({
      where: { id },
      data: { slug, name, description, iconName, sortOrder: asInt(body.sortOrder) },
    })
    revalidatePublicContent()
    return NextResponse.json({ industry })
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        return NextResponse.json({ error: 'Industry not found.' }, { status: 404 })
      }
      if (error.code === 'P2002') {
        return NextResponse.json(
          { error: `An industry with the slug "${slug}" already exists. Use a different name.` },
          { status: 409 },
        )
      }
    }
    console.error('Failed to update industry:', error)
    return NextResponse.json({ error: 'Failed to update industry.' }, { status: 500 })
  }
}

// DELETE /api/admin/industries/:id
export async function DELETE(_request: Request, { params }: RouteContext) {
  const denied = await requireAdmin()
  if (denied) return denied

  const { id } = await params

  try {
    await prisma.industry.delete({ where: { id } })
    revalidatePublicContent()
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Industry not found.' }, { status: 404 })
  }
}
