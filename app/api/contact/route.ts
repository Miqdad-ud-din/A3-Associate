import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// Prisma requires the Node.js runtime (not Edge).
export const runtime = 'nodejs'

// Reasonable max lengths to bound payloads / DB writes.
const MAX = {
  name: 100,
  email: 254, // RFC 5321 max
  company: 150,
  phone: 30,
  message: 5000,
} as const

// Pragmatic email check — not full RFC 5322, just "looks like an email".
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// --- Basic in-memory rate limiter -----------------------------------------
// Fixed window per client IP. NOTE: this lives in a single serverless
// instance's memory, so it resets on cold start and isn't shared across
// instances — it's a lightweight speed bump for bots, not a hard guarantee.
// For stronger limits, back this with Vercel KV / Upstash Redis later.
const RATE_LIMIT = { windowMs: 60 * 60 * 1000, max: 3 }
const recentHits = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const fresh = (recentHits.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT.windowMs,
  )
  fresh.push(now)
  recentHits.set(ip, fresh)
  return fresh.length > RATE_LIMIT.max
}

function getClientIp(request: Request): string {
  const xff = request.headers.get('x-forwarded-for')
  if (xff) return xff.split(',')[0].trim()
  return request.headers.get('x-real-ip') ?? 'unknown'
}

function asString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

// Validation/rate-limit/server errors all share this shape:
//   { success: false, errors: [{ field?, message }] }
// `field` is present for per-input errors so the client can render them inline;
// form-level problems (rate limit, server error) omit it.
type FieldError = { field?: string; message: string }

function fail(errors: FieldError[], status: number) {
  return NextResponse.json({ success: false, errors }, { status })
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return fail([{ message: 'Invalid request body.' }], 400)
  }

  // --- Honeypot ------------------------------------------------------------
  // `website` is a hidden field no human fills. If it has content, it's almost
  // certainly a bot — return a success-looking response without writing, so we
  // don't tip the bot off, but nothing hits the database.
  if (asString(body.website) !== '') {
    return NextResponse.json({ success: true }, { status: 200 })
  }

  // --- Rate limit ----------------------------------------------------------
  if (isRateLimited(getClientIp(request))) {
    return fail(
      [{ message: 'Too many submissions. Please try again later.' }],
      429,
    )
  }

  // --- Validate ------------------------------------------------------------
  const name = asString(body.name)
  const email = asString(body.email)
  const message = asString(body.message)
  const company = asString(body.company)
  const phone = asString(body.phone)

  const errors: FieldError[] = []

  if (!name) errors.push({ field: 'name', message: 'Name is required.' })
  else if (name.length > MAX.name)
    errors.push({ field: 'name', message: `Name must be ${MAX.name} characters or fewer.` })

  if (!email) errors.push({ field: 'email', message: 'Email is required.' })
  else if (email.length > MAX.email || !EMAIL_RE.test(email))
    errors.push({ field: 'email', message: 'Please enter a valid email address.' })

  if (!message) errors.push({ field: 'message', message: 'Message is required.' })
  else if (message.length > MAX.message)
    errors.push({ field: 'message', message: `Message must be ${MAX.message} characters or fewer.` })

  if (company.length > MAX.company)
    errors.push({ field: 'company', message: `Company must be ${MAX.company} characters or fewer.` })

  if (phone.length > MAX.phone)
    errors.push({ field: 'phone', message: `Phone must be ${MAX.phone} characters or fewer.` })

  if (errors.length > 0) return fail(errors, 400)

  // --- Persist -------------------------------------------------------------
  try {
    await prisma.contactSubmission.create({
      data: {
        name,
        email,
        message,
        company: company || null,
        phone: phone || null,
        // status defaults to `new` per the schema.
      },
    })
    return NextResponse.json({ success: true }, { status: 201 })
  } catch (error) {
    console.error('Failed to save contact submission:', error)
    return fail(
      [{ message: 'Something went wrong on our end. Please try again.' }],
      500,
    )
  }
}
