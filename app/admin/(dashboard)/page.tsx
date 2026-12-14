import Link from 'next/link'
import { prisma } from '@/lib/prisma'

// Admin dashboard — always render fresh counts (never cache).
export const dynamic = 'force-dynamic'

const STATUS_STYLES: Record<string, string> = {
  new: 'bg-blue-100 text-blue-800',
  read: 'bg-gray-100 text-gray-700',
  archived: 'bg-amber-100 text-amber-800',
}

export default async function AdminDashboard() {
  const [submissionsTotal, submissionsNew, productsTotal, industriesTotal, recent] =
    await Promise.all([
      prisma.contactSubmission.count(),
      prisma.contactSubmission.count({ where: { status: 'new' } }),
      prisma.product.count(),
      prisma.industry.count(),
      prisma.contactSubmission.findMany({ orderBy: { createdAt: 'desc' }, take: 5 }),
    ])

  const cards = [
    { label: 'Total submissions', value: submissionsTotal, href: '/admin/submissions' },
    { label: 'New submissions', value: submissionsNew, href: '/admin/submissions' },
    { label: 'Products', value: productsTotal, href: '/admin/products' },
    { label: 'Industries', value: industriesTotal, href: '/admin/industries' },
  ]

  return (
    <>
      <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
      <p className="mt-1 text-sm text-gray-500">Content and contact submissions at a glance.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="rounded-lg border border-gray-200 bg-white p-5 hover:border-gray-400 hover:shadow-sm"
          >
            <div className="text-3xl font-semibold text-gray-900">{c.value}</div>
            <div className="mt-1 text-sm text-gray-500">{c.label}</div>
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Recent submissions</h2>
          <Link href="/admin/submissions" className="text-sm text-blue-700 hover:underline">
            View all
          </Link>
        </div>

        {recent.length === 0 ? (
          <p className="text-sm text-gray-500">No submissions yet.</p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full border-collapse text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-medium">Received</th>
                  <th className="p-3 font-medium">Name</th>
                  <th className="p-3 font-medium">Email</th>
                  <th className="p-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((s) => (
                  <tr key={s.id} className="border-t border-gray-100">
                    <td className="whitespace-nowrap p-3 text-gray-500">
                      {s.createdAt.toLocaleString()}
                    </td>
                    <td className="p-3 text-gray-900">{s.name}</td>
                    <td className="p-3 text-gray-700">{s.email}</td>
                    <td className="p-3">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[s.status]}`}
                      >
                        {s.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  )
}
