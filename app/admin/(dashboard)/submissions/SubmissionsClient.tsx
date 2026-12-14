'use client'

import { useEffect, useState } from 'react'

type Status = 'new' | 'read' | 'archived'
type Filter = 'all' | Status

type Submission = {
  id: string
  name: string
  email: string
  company: string | null
  phone: string | null
  message: string
  status: Status
  createdAt: string
}

const STATUS_STYLES: Record<Status, string> = {
  new: 'bg-blue-100 text-blue-800',
  read: 'bg-gray-100 text-gray-700',
  archived: 'bg-amber-100 text-amber-800',
}

const FILTERS: Filter[] = ['all', 'new', 'read', 'archived']

function formatDate(iso: string): string {
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString()
}

export default function SubmissionsClient() {
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  // ids with an in-flight status/delete request, to disable their buttons.
  const [busy, setBusy] = useState<Set<string>>(new Set())

  async function load() {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/admin/submissions')
      if (!res.ok) throw new Error('Failed to load submissions.')
      const data = await res.json()
      setSubmissions(data.submissions)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  function setBusyFor(id: string, value: boolean) {
    setBusy((prev) => {
      const next = new Set(prev)
      if (value) next.add(id)
      else next.delete(id)
      return next
    })
  }

  async function updateStatus(id: string, status: Status) {
    setBusyFor(id, true)
    try {
      const res = await fetch(`/api/admin/submissions/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      if (!res.ok) throw new Error('Failed to update status.')
      const data = await res.json()
      setSubmissions((prev) => prev.map((s) => (s.id === id ? data.submission : s)))
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setBusyFor(id, false)
    }
  }

  async function remove(id: string) {
    if (!confirm('Permanently delete this submission?')) return
    setBusyFor(id, true)
    try {
      const res = await fetch(`/api/admin/submissions/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete submission.')
      setSubmissions((prev) => prev.filter((s) => s.id !== id))
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setBusyFor(id, false)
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

  if (submissions.length === 0)
    return <p className="mt-6 text-sm text-gray-500">No submissions yet.</p>

  const counts: Record<Filter, number> = {
    all: submissions.length,
    new: submissions.filter((s) => s.status === 'new').length,
    read: submissions.filter((s) => s.status === 'read').length,
    archived: submissions.filter((s) => s.status === 'archived').length,
  }
  const visible = filter === 'all' ? submissions : submissions.filter((s) => s.status === filter)

  return (
    <div className="mt-6">
      {/* Status filter */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-3 py-1 text-sm capitalize ${
              filter === f
                ? 'border-gray-900 bg-gray-900 text-white'
                : 'border-gray-300 text-gray-600 hover:bg-gray-100'
            }`}
          >
            {f} ({counts[f]})
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-6 text-sm text-gray-500">No {filter} submissions.</p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-gray-50 text-left text-gray-600">
              <tr>
                <th className="p-3 font-medium">Received</th>
                <th className="p-3 font-medium">Name</th>
                <th className="p-3 font-medium">Email</th>
                <th className="p-3 font-medium">Company</th>
                <th className="p-3 font-medium">Message</th>
                <th className="p-3 font-medium">Status</th>
                <th className="p-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((s) => {
                const isBusy = busy.has(s.id)
                return (
                  <tr key={s.id} className="border-t border-gray-100 align-top">
                    <td className="whitespace-nowrap p-3 text-gray-500">{formatDate(s.createdAt)}</td>
                    <td className="p-3 text-gray-900">{s.name}</td>
                    <td className="p-3 text-gray-700">
                      <a href={`mailto:${s.email}`} className="text-blue-700 hover:underline">
                        {s.email}
                      </a>
                      {s.phone && <div className="text-gray-500">{s.phone}</div>}
                    </td>
                    <td className="p-3 text-gray-700">{s.company ?? '—'}</td>
                    <td className="max-w-xs p-3 text-gray-700">
                      <div className="whitespace-pre-wrap">{s.message}</div>
                    </td>
                    <td className="p-3">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[s.status]}`}
                      >
                        {s.status}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex flex-col gap-1">
                        {s.status !== 'read' && (
                          <button
                            onClick={() => updateStatus(s.id, 'read')}
                            disabled={isBusy}
                            className="text-left text-blue-700 hover:underline disabled:opacity-50"
                          >
                            Mark read
                          </button>
                        )}
                        {s.status !== 'new' && (
                          <button
                            onClick={() => updateStatus(s.id, 'new')}
                            disabled={isBusy}
                            className="text-left text-blue-700 hover:underline disabled:opacity-50"
                          >
                            Mark new
                          </button>
                        )}
                        {s.status !== 'archived' && (
                          <button
                            onClick={() => updateStatus(s.id, 'archived')}
                            disabled={isBusy}
                            className="text-left text-amber-700 hover:underline disabled:opacity-50"
                          >
                            Archive
                          </button>
                        )}
                        <button
                          onClick={() => remove(s.id)}
                          disabled={isBusy}
                          className="text-left text-red-700 hover:underline disabled:opacity-50"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
