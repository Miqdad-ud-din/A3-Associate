'use client'

import { useEffect, useState } from 'react'

type Industry = {
  id: string
  slug: string
  name: string
  description: string
  iconName: string
  sortOrder: number
}

type FormState = {
  name: string
  description: string
  iconName: string
  sortOrder: string
}

const EMPTY_FORM: FormState = { name: '', description: '', iconName: '', sortOrder: '0' }

function toForm(i: Industry): FormState {
  return {
    name: i.name,
    description: i.description,
    iconName: i.iconName,
    sortOrder: String(i.sortOrder),
  }
}

export default function IndustriesClient() {
  const [industries, setIndustries] = useState<Industry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // null = list view; 'new' = create form; otherwise the industry being edited.
  const [editing, setEditing] = useState<Industry | 'new' | null>(null)
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')

  async function load() {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/admin/industries')
      if (!res.ok) throw new Error('Failed to load industries.')
      const data = await res.json()
      setIndustries(data.industries)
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

  function startEdit(i: Industry) {
    setForm(toForm(i))
    setFormError('')
    setEditing(i)
  }

  function cancel() {
    setEditing(null)
    setFormError('')
  }

  async function save(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setFormError('')

    const payload = {
      name: form.name,
      description: form.description,
      iconName: form.iconName,
      sortOrder: Number(form.sortOrder) || 0,
    }

    const isNew = editing === 'new'
    const url = isNew ? '/api/admin/industries' : `/api/admin/industries/${(editing as Industry).id}`
    const method = isNew ? 'POST' : 'PUT'

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Failed to save industry.')
      setEditing(null)
      await load()
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setSaving(false)
    }
  }

  async function remove(i: Industry) {
    if (!confirm(`Delete "${i.name}"? This cannot be undone.`)) return
    try {
      const res = await fetch(`/api/admin/industries/${i.id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete industry.')
      setIndustries((prev) => prev.filter((x) => x.id !== i.id))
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
          {editing === 'new' ? 'New industry' : `Edit: ${(editing as Industry).name}`}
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
          <span className="text-sm font-medium text-gray-700">Description</span>
          <textarea
            className={fieldClass}
            rows={4}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-gray-700">Icon name</span>
          <input
            className={fieldClass}
            value={form.iconName}
            onChange={(e) => setForm({ ...form, iconName: e.target.value })}
            placeholder="Material Symbols name, e.g. local_shipping"
            required
          />
        </label>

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

      {industries.length === 0 ? (
        <p className="mt-6 text-sm text-gray-500">No industries yet.</p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-gray-50 text-left text-gray-600">
              <tr>
                <th className="p-3 font-medium">#</th>
                <th className="p-3 font-medium">Name</th>
                <th className="p-3 font-medium">Description</th>
                <th className="p-3 font-medium">Icon</th>
                <th className="p-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {industries.map((i) => (
                <tr key={i.id} className="border-t border-gray-100 align-top">
                  <td className="p-3 text-gray-500">{i.sortOrder}</td>
                  <td className="p-3 font-medium text-gray-900">{i.name}</td>
                  <td className="max-w-md p-3 text-gray-600">{i.description}</td>
                  <td className="p-3 text-gray-600">{i.iconName}</td>
                  <td className="p-3">
                    <div className="flex gap-3">
                      <button
                        onClick={() => startEdit(i)}
                        className="text-blue-700 hover:underline"
                      >
                        Edit
                      </button>
                      <button onClick={() => remove(i)} className="text-red-700 hover:underline">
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
