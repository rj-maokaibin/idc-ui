'use client'

import { useState } from 'react'
import { Bell, ChevronRight, LogOut, Menu, X } from 'lucide-react'
import { Logo } from './logo'
import { primaryNav, secondaryNav, mobileTabs } from './nav-config'
import { cn } from '@/lib/utils'

export function MobileHeader() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="flex h-14 items-center gap-3 border-b border-border bg-card px-4 lg:hidden">
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="flex size-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-secondary"
        >
          <Menu className="size-5" />
        </button>

        <div className="flex flex-1 justify-center">
          <Logo />
        </div>

        <button
          type="button"
          aria-label="Notifications, 5 unread"
          className="relative flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary"
        >
          <Bell className="size-5" />
          <span className="absolute right-1 top-1 flex min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold leading-none text-white">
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
            'absolute inset-0 bg-foreground/40 transition-opacity duration-300',
            open ? 'opacity-100' : 'opacity-0',
          )}
          onClick={() => setOpen(false)}
        />
        <div
          role="dialog"
          aria-label="Navigation menu"
          className={cn(
            'absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-card shadow-xl transition-transform duration-300',
            open ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <div className="flex items-center justify-end px-4 pt-4">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="flex items-center gap-3 px-5 pb-4">
            <span className="flex size-11 items-center justify-center rounded-full bg-accent text-sm font-semibold text-primary">
              JD
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold text-foreground">John Doe</span>
              <span className="block text-xs text-muted-foreground">john.doe@example.com</span>
            </span>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 pb-6">
            <ul className="flex flex-col gap-1">
              {primaryNav.map((item) => (
                <li key={item.label}>
                  <a
                    href="#"
                    aria-current={item.active ? 'page' : undefined}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                      item.active
                        ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                        : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
                    )}
                  >
                    <item.icon className="size-5 shrink-0" />
                    {item.label}
                    {item.label === 'Tickets' && (
                      <span className="ml-auto rounded-full bg-info-muted px-2 py-0.5 text-xs font-semibold text-info">
                        3
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>

            <div className="my-3 h-px bg-border" />

            <ul className="flex flex-col gap-1">
              {secondaryNav.map((item) => (
                <li key={item.label}>
                  <a
                    href="#"
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    <item.icon className="size-5 shrink-0" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="my-3 h-px bg-border" />

            <a
              href="#"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-destructive transition-colors hover:bg-danger-muted"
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
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-stretch border-t border-border bg-card lg:hidden">
      {mobileTabs.map((item) => (
        <a
          key={item.label}
          href="#"
          aria-current={item.active ? 'page' : undefined}
          className={cn(
            'flex flex-1 flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors',
            item.active ? 'text-primary' : 'text-muted-foreground',
          )}
        >
          <item.icon className="size-5" />
          {item.label}
        </a>
      ))}
    </nav>
  )
}
