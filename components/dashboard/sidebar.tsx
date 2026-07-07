import { ChevronRight, Gift } from 'lucide-react'
import { Logo } from './logo'
import { primaryNav } from './nav-config'
import { cn } from '@/lib/utils'

export function Sidebar() {
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-sidebar lg:flex">
      <div className="flex h-16 items-center px-6">
        <Logo />
      </div>

      <nav className="flex-1 px-3 py-2">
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
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-3">
        <div className="rounded-xl border border-border bg-accent/60 p-4">
          <div className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Gift className="size-5" />
          </div>
          <h3 className="mt-3 text-sm font-semibold text-foreground">Refer &amp; Earn</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Invite friends and earn account credit.
          </p>
          <button
            type="button"
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-primary/30 bg-card px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-accent"
          >
            Refer Now
            <ChevronRight className="size-3.5" />
          </button>
        </div>
      </div>

      <div className="px-6 py-4 text-xs leading-relaxed text-muted-foreground">
        <p>&copy; 2025 HostPro, Inc.</p>
        <p>All rights reserved.</p>
      </div>
    </aside>
  )
}
