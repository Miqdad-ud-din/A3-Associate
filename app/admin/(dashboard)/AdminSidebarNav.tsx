'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Sidebar links with active-route highlighting. Client component (needs
// usePathname); logout stays a server action in the layout.
const LINKS = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/submissions', label: 'Submissions' },
  { href: '/admin/products', label: 'Products' },
  { href: '/admin/industries', label: 'Industries' },
]

export default function AdminSidebarNav() {
  const pathname = usePathname()
  const isActive = (href: string) =>
    href === '/admin' ? pathname === '/admin' : pathname.startsWith(href)

  return (
    <nav className="flex flex-row flex-wrap gap-1 px-2 pb-2 md:flex-col md:pb-0">
      {LINKS.map((link) => {
        const active = isActive(link.href)
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? 'page' : undefined}
            className={`rounded px-3 py-2 text-sm ${
              active
                ? 'bg-gray-900 font-medium text-white'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`}
          >
            {link.label}
          </Link>
        )
      })}
    </nav>
  )
}
