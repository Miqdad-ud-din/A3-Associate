'use client'

import { useEffect, useState } from 'react'

type SpecRow = { label: string; value: string }

type Product = {
  id: string
  slug: string
  name: string
  shortDescription: string
  fullDescription: string
  specs: SpecRow[]
  iconName: string
  imageUrl: string | null
  sortOrder: number
}

type FormState = {
  name: string
  shortDescription: string
  fullDescription: string
  specs: SpecRow[]
  iconName: string
  imageUrl: string
  sortOrder: string
}

const EMPTY_FORM: FormState = {
  name: '',
  shortDescription: '',
  fullDescription: '',
  specs: [{ label: '', value: '' }],
  iconName: '',
  imageUrl: '',
  sortOrder: '0',
}

function toForm(p: Product): FormState {
  return {
    name: p.name,
    shortDescription: p.shortDescription,
    fullDescription: p.fullDescription,
    specs: p.specs.length > 0 ? p.specs : [{ label: '', value: '' }],
    iconName: p.iconName,
    imageUrl: p.imageUrl ?? '',
    sortOrder: String(p.sortOrder),
  }
}

// Coerce the JSON `specs` field (typed as unknown from the API) into SpecRow[].
function readSpecs(value: unknown): SpecRow[] {
  if (!Array.isArray(value)) return []
  return value.map((row) => {
    const r = (row ?? {}) as Record<string, unknown>
    return { label: String(r.label ?? ''), value: String(r.value ?? '') }
  })
}

// An uploaded image is stored inline as a data: URL (no separate file storage
// needed — works on any host, survives redeploys, lives in the same imageUrl
// field as a pasted link).
const isDataUrl = (s: string) => s.startsWith('data:')

// Read a chosen file, downscale it to keep the embedded data URL small, and
// return it as a JPEG data URL. Cap the longest side so big phone photos don't
// bloat the page/database.
const MAX_IMAGE_DIM = 1000

async function fileToResizedDataUrl(file: File): Promise<string> {
  const original = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = () => reject(new Error('read failed'))
    reader.readAsDataURL(file)
  })

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('decode failed'))
    image.src = original
  })

  let { width, height } = img
  if (Math.max(width, height) > MAX_IMAGE_DIM) {
    const scale = MAX_IMAGE_DIM / Math.max(width, height)
    width = Math.round(width * scale)
    height = Math.round(height * scale)
  }

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return original
  ctx.drawImage(img, 0, 0, width, height)
  return canvas.toDataURL('image/jpeg', 0.82)
}

export default function ProductsClient() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // null = list view; 'new' = create form; otherwise the product being edited.
  const [editing, setEditing] = useState<Product | 'new' | null>(null)
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')
  const [imageError, setImageError] = useState('')

  async function load() {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/admin/products')
      if (!res.ok) throw new Error('Failed to load products.')
      const data = await res.json()
      const list: Product[] = data.products.map((p: Product) => ({
        ...p,
        specs: readSpecs(p.specs),
      }))
      setProducts(list)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  function startCreate() {
    setForm(EMPTY_FORM)
    setFormError('')
    setEditing('new')
  }

  function startEdit(p: Product) {
    setForm(toForm(p))
    setFormError('')
    setEditing(p)
  }

  function cancel() {
    setEditing(null)
    setFormError('')
  }

  function updateSpec(index: number, key: keyof SpecRow, value: string) {
    setForm((f) => {
      const specs = f.specs.map((row, i) => (i === index ? { ...row, [key]: value } : row))
      return { ...f, specs }
    })
  }

  function addSpec() {
    setForm((f) => ({ ...f, specs: [...f.specs, { label: '', value: '' }] }))
  }

  function removeSpec(index: number) {
    setForm((f) => ({ ...f, specs: f.specs.filter((_, i) => i !== index) }))
  }

  async function onImageFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setImageError('Please choose an image file (jpg, png, webp…).')
      return
    }
    setImageError('')
    try {
      const dataUrl = await fileToResizedDataUrl(file)
      setForm((f) => ({ ...f, imageUrl: dataUrl }))
    } catch {
      setImageError('Could not read that image. Try a different file.')
    } finally {
      // Allow re-selecting the same file later.
      e.target.value = ''
    }
  }

  async function save(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setFormError('')

    const payload = {
      name: form.name,
      shortDescription: form.shortDescription,
      fullDescription: form.fullDescription,
      specs: form.specs.filter((s) => s.label.trim() !== '' || s.value.trim() !== ''),
      iconName: form.iconName,
      imageUrl: form.imageUrl.trim(),
      sortOrder: Number(form.sortOrder) || 0,
    }

    const isNew = editing === 'new'
    const url = isNew ? '/api/admin/products' : `/api/admin/products/${(editing as Product).id}`
    const method = isNew ? 'POST' : 'PUT'

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Failed to save product.')
      setEditing(null)
      await load()
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setSaving(false)
    }
  }

  async function remove(p: Product) {
    if (!confirm(`Delete "${p.name}"? This cannot be undone.`)) return
    try {
      const res = await fetch(`/api/admin/products/${p.id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete product.')
      setProducts((prev) => prev.filter((x) => x.id !== p.id))
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  if (loading) return <p className="mt-6 text-sm text-gray-500">Loading…</p>
  if (error)
    return (
      <div className="mt-6 text-sm text-red-700">
        {error}{' '}
        <button onClick={load} className="underline">
          Retry
        </button>
      </div>
    )

  if (editing !== null) {
    const fieldClass = 'w-full rounded border border-gray-300 px-3 py-2 text-sm'
    return (
      <form onSubmit={save} className="mt-6 max-w-2xl space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">
          {editing === 'new' ? 'New product' : `Edit: ${(editing as Product).name}`}
        </h2>

        <label className="block">
          <span className="text-sm font-medium text-gray-700">Name</span>
          <input
            className={fieldClass}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <span className="mt-1 block text-xs text-gray-400">
            The URL slug is generated automatically from the name.
          </span>
        </label>

        <label className="block">
          <span className="text-sm font-medium text-gray-700">Short description</span>
          <textarea
            className={fieldClass}
            rows={2}
            value={form.shortDescription}
            onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
            required
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-gray-700">Full description</span>
          <textarea
            className={fieldClass}
            rows={4}
            value={form.fullDescription}
            onChange={(e) => setForm({ ...form, fullDescription: e.target.value })}
            required
          />
        </label>

        <div>
          <span className="text-sm font-medium text-gray-700">Specs</span>
          <div className="mt-1 space-y-2">
            {form.specs.map((spec, i) => (
              <div key={i} className="flex gap-2">
                <input
                  className={fieldClass}
                  placeholder="Label (e.g. Density)"
                  value={spec.label}
                  onChange={(e) => updateSpec(i, 'label', e.target.value)}
                />
                <input
                  className={fieldClass}
                  placeholder="Value (e.g. 820–845 kg/m³)"
                  value={spec.value}
                  onChange={(e) => updateSpec(i, 'value', e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => removeSpec(i)}
                  className="shrink-0 rounded border border-gray-300 px-3 text-sm text-red-700 hover:bg-red-50"
                  aria-label="Remove spec"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addSpec}
            className="mt-2 text-sm text-blue-700 hover:underline"
          >
            + Add spec
          </button>
        </div>

        <label className="block">
          <span className="text-sm font-medium text-gray-700">Icon name</span>
          <input
            className={fieldClass}
            value={form.iconName}
            onChange={(e) => setForm({ ...form, iconName: e.target.value })}
            placeholder="Material Symbols name, e.g. local_gas_station"
            required
          />
        </label>

        <div className="block">
          <span className="text-sm font-medium text-gray-700">Product image</span>
          <span className="mt-1 block text-xs text-gray-400">
            Optional. Upload a picture from your computer, or paste an image link.
            When blank, the card falls back to the Material Symbols icon above.
          </span>

          {/* Upload from computer */}
          <input
            type="file"
            accept="image/*"
            onChange={onImageFile}
            className="mt-2 block w-full text-sm text-gray-600 file:mr-3 file:rounded file:border-0 file:bg-blue-700 file:px-3 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-blue-800"
          />

          {/* Or paste a URL (kept blank while an uploaded image is in place) */}
          <input
            type="url"
            className={`${fieldClass} mt-2`}
            value={isDataUrl(form.imageUrl) ? '' : form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            placeholder="…or paste an image URL (https://…)"
          />

          {imageError && <span className="mt-1 block text-xs text-red-600">{imageError}</span>}

          {form.imageUrl.trim() !== '' && (
            <div className="mt-2">
              <span className="block h-32 w-56 overflow-hidden rounded border border-gray-200 bg-gray-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={form.imageUrl} alt="Preview" className="h-full w-full object-cover" />
              </span>
              <div className="mt-1 flex items-center gap-3 text-xs text-gray-500">
                <span>{isDataUrl(form.imageUrl) ? 'Uploaded image' : 'Linked image'}</span>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, imageUrl: '' })}
                  className="text-red-700 hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          )}
        </div>

        <label className="block">
          <span className="text-sm font-medium text-gray-700">Sort order</span>
          <input
            type="number"
            className={fieldClass}
            value={form.sortOrder}
            onChange={(e) => setForm({ ...form, sortOrder: e.target.value })}
          />
        </label>

        {formError && <p className="text-sm text-red-700">{formError}</p>}

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={saving}
            className="rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 disabled:opacity-50"
          >
            {saving ? 'Saving…' : 'Save'}
          </button>
          <button
            type="button"
            onClick={cancel}
            className="rounded border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </form>
    )
  }

  return (
    <div className="mt-6">
      <button
        onClick={startCreate}
        className="rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
      >
        + Add new
      </button>

      {products.length === 0 ? (
        <p className="mt-6 text-sm text-gray-500">No products yet.</p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-gray-50 text-left text-gray-600">
              <tr>
                <th className="p-3 font-medium">#</th>
                <th className="p-3 font-medium">Image</th>
                <th className="p-3 font-medium">Name</th>
                <th className="p-3 font-medium">Short description</th>
                <th className="p-3 font-medium">Icon</th>
                <th className="p-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-t border-gray-100 align-top">
                  <td className="p-3 text-gray-500">{p.sortOrder}</td>
                  <td className="p-3">
                    {p.imageUrl ? (
                      <span className="block h-10 w-16 overflow-hidden rounded border border-gray-200 bg-gray-50">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.imageUrl}
                          alt={p.name}
                          className="h-full w-full object-cover"
                        />
                      </span>
                    ) : (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>
                  <td className="p-3 font-medium text-gray-900">{p.name}</td>
                  <td className="max-w-md p-3 text-gray-600">{p.shortDescription}</td>
                  <td className="p-3 text-gray-600">{p.iconName}</td>
                  <td className="p-3">
                    <div className="flex gap-3">
                      <button
                        onClick={() => startEdit(p)}
                        className="text-blue-700 hover:underline"
                      >
                        Edit
                      </button>
                      <button onClick={() => remove(p)} className="text-red-700 hover:underline">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
