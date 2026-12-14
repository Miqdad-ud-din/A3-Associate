import { auth, signOut } from '@/auth'
import AdminSidebarNav from './AdminSidebarNav'

// Shared chrome for the authenticated admin pages. Lives in the (dashboard)
// route group so it wraps the dashboard / submissions / products / industries
// pages but NOT /admin/login, which sits outside the group and stays
// standalone. Plain utility styling — intentionally separate from the public
// site's design system.
export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  return (
    <div className="min-h-screen bg-gray-50 md:flex">
      <aside className="flex flex-col border-b border-gray-200 bg-white md:w-56 md:shrink-0 md:border-b-0 md:border-r">
        <div className="px-5 py-4 text-base font-semibold text-gray-900">A3 Admin</div>
        <AdminSidebarNav />
        <div className="mt-auto border-t border-gray-100 px-5 py-4 text-sm text-gray-500">
          {session?.user?.email && (
            <div className="mb-2 truncate" title={session.user.email}>
              {session.user.email}
            </div>
          )}
          <form
            action={async () => {
              'use server'
              await signOut({ redirectTo: '/admin/login' })
            }}
          >
            <button type="submit" className="text-gray-600 underline hover:text-gray-900">
              Sign out
            </button>
          </form>
        </div>
      </aside>
      <main className="min-w-0 flex-1">
        <div className="mx-auto max-w-6xl p-6">{children}</div>
      </main>
    </div>
  )
}
