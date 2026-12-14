import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/api-auth'

export const runtime = 'nodejs'

type RouteContext = { params: Promise<{ id: string }> }

const VALID_STATUSES = ['new', 'read', 'archived'] as const
type Status = (typeof VALID_STATUSES)[number]

function isStatus(value: unknown): value is Status {
  return typeof value === 'string' && (VALID_STATUSES as readonly string[]).includes(value)
}

// PATCH /api/admin/submissions/:id — update a submission's status
// (e.g. mark as read or archived). Body: { status: 'new' | 'read' | 'archived' }.
export async function PATCH(request: Request, { params }: RouteContext) {
  const denied = await requireAdmin()
  if (denied) return denied

  const { id } = await params

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  if (!isStatus(body.status)) {
    return NextResponse.json(
      { error: `status must be one of: ${VALID_STATUSES.join(', ')}.` },
      { status: 400 },
    )
  }

  try {
    const submission = await prisma.contactSubmission.update({
      where: { id },
      data: { status: body.status },
    })
    return NextResponse.json({ submission })
  } catch {
    return NextResponse.json({ error: 'Submission not found.' }, { status: 404 })
  }
}

// DELETE /api/admin/submissions/:id — permanently remove a submission.
export async function DELETE(_request: Request, { params }: RouteContext) {
  const denied = await requireAdmin()
  if (denied) return denied

  const { id } = await params

  try {
    await prisma.contactSubmission.delete({ where: { id } })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Submission not found.' }, { status: 404 })
  }
}
