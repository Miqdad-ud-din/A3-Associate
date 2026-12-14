import type { Prisma } from '@prisma/client'
import { revalidatePath } from 'next/cache'

// Shared helpers for the Product / Industry admin CRUD routes.

// After a product/industry create/update/delete, refresh the public pages that
// render this content so edits show up without waiting for the ISR window or a
// redeploy. The home page surfaces both, so it's always included.
export function revalidatePublicContent(): void {
  revalidatePath('/')
  revalidatePath('/products')
  revalidatePath('/industries')
}

export type SpecRow = { label: string; value: string }

// Turn a display name into a URL-safe slug. The schema requires `slug` to be
// unique, but the admin edit form only exposes name/description/etc., so we
// derive the slug here instead of asking the user for it.
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function asString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

export function asInt(value: unknown, fallback = 0): number {
  const n = typeof value === 'number' ? value : Number(asString(value))
  return Number.isFinite(n) ? Math.trunc(n) : fallback
}

// Normalize the incoming specs payload into a clean { label, value }[] array,
// dropping any rows where both fields are empty. Returns a Prisma-ready JSON
// value.
export function normalizeSpecs(value: unknown): Prisma.InputJsonValue {
  if (!Array.isArray(value)) return []
  const rows: SpecRow[] = value
    .map((row) => {
      const r = (row ?? {}) as Record<string, unknown>
      return { label: asString(r.label), value: asString(r.value) }
    })
    .filter((row) => row.label !== '' || row.value !== '')
  return rows as unknown as Prisma.InputJsonValue
}
