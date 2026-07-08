'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Bell, LogOut, Menu, X } from 'lucide-react'
import { Logo } from './logo'
import { primaryNav, secondaryNav, mobileTabs } from './nav-config'
import { cn } from '@/lib/utils'

export function MobileHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <>
      <header className="flex h-14 items-center gap-3 border-b border-gray-200 bg-card px-4 lg:hidden">
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="flex size-9 items-center justify-center rounded-lg text-gray-700 transition-colors hover:bg-gray-100"
        >
          <Menu className="size-5" />
        </button>

        <div className="flex flex-1 justify-center">
          <Logo />
        </div>

        <button
          type="button"
          aria-label="Notifications, 5 unread"
          className="relative flex size-9 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100"
        >
          <Bell className="size-5" strokeWidth={1.75} />
          <span className="absolute right-1 top-1 flex min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold leading-none text-white">
            5
          </span>
        </button>
      </header>

      {/* Drawer */}
      <div
        className={cn(
          'fixed inset-0 z-50 lg:hidden',
          open ? 'pointer-events-auto' : 'pointer-events-none',
        )}
        aria-hidden={!open}
      >
        <div
          className={cn(
            'absolute inset-0 bg-gray-900/40 transition-opacity duration-300',
            open ? 'opacity-100' : 'opacity-0',
          )}
          onClick={() => setOpen(false)}
        />
        <div
          role="dialog"
          aria-label="Navigation menu"
          className={cn(
            'absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col border-l border-gray-200 bg-card transition-transform duration-300',
            open ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <div className="flex items-center justify-end px-4 pt-4">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="flex size-9 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="flex items-center gap-3 px-5 pb-4">
            <span className="flex size-11 items-center justify-center rounded-full border border-gray-200 bg-gray-50 text-sm font-semibold text-gray-600">
              JD
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold text-gray-900">John Doe</span>
              <span className="block text-xs text-gray-500">john.doe@example.com</span>
            </span>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 pb-6">
            <ul className="flex flex-col gap-1">
              {primaryNav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                      isActive(item.href)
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
              ))}
            </ul>

            <div className="my-3 h-px bg-gray-200" />

            <ul className="flex flex-col gap-1">
              {secondaryNav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-900"
                  >
                    <item.icon className="size-5 shrink-0" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="my-3 h-px bg-gray-200" />

            <a
              href="#"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
            >
              <LogOut className="size-5 shrink-0" />
              Log Out
            </a>
          </nav>
        </div>
      </div>
    </>
  )
}

export function MobileTabBar() {
  const pathname = usePathname()

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-stretch border-t border-gray-200 bg-card lg:hidden">
      {mobileTabs.map((item) => {
        const active =
          item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
        return (
          <Link
            key={item.label}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'flex flex-1 flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors',
              active ? 'text-primary' : 'text-gray-400',
            )}
          >
            <item.icon className="size-5" />
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
