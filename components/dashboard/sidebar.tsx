'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight, ChevronsLeft, Gift } from 'lucide-react'
import { Logo } from './logo'
import { primaryNav } from './nav-config'
import { cn } from '@/lib/utils'

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-gray-200 bg-sidebar lg:flex">
      <div className="flex h-16 items-center px-6">
        <Logo />
      </div>

      <nav className="flex-1 px-3 py-2">
        <ul className="flex flex-col gap-1">
          {primaryNav.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href)
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    active
                      ? 'bg-primary/10 text-primary'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900',
                  )}
                >
                  <item.icon className="size-5 shrink-0" />
                  {item.label}
                  {item.badge && (
                    <span className="ml-auto flex min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-[11px] font-semibold leading-none text-white">
                      {item.badge}
                    </span>
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="p-3">
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <div className="flex size-10 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 text-primary">
            <Gift className="size-5" strokeWidth={1.75} />
          </div>
          <h3 className="mt-3 text-sm font-semibold text-gray-900">Refer &amp; Earn</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-500">
            Invite friends and earn account credit.
          </p>
          <button
            type="button"
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-gray-200 bg-card px-3 py-2 text-xs font-semibold text-gray-900 transition-colors hover:bg-gray-100"
          >
            Refer Now
            <ChevronRight className="size-3.5" />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-gray-200 px-6 py-4">
        <div className="text-xs leading-relaxed text-gray-400">
          <p>&copy; 2025 HostPro, Inc.</p>
          <p>All rights reserved.</p>
        </div>
        <button
          type="button"
          aria-label="Collapse sidebar"
          className="flex size-7 shrink-0 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
        >
          <ChevronsLeft className="size-4" />
        </button>
      </div>
    </aside>
  )
}
