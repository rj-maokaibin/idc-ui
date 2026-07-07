import { Bell, ChevronDown, Globe, Search } from 'lucide-react'

export function Header() {
  return (
    <header className="hidden h-16 shrink-0 items-center gap-4 border-b border-border bg-card px-6 lg:flex">
      <div className="relative max-w-md flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          placeholder="Search services, invoices, tickets..."
          aria-label="Search"
          className="h-10 w-full rounded-lg border border-border bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="ml-auto flex items-center gap-3">
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
        >
          <Globe className="size-4 text-muted-foreground" />
          English
          <ChevronDown className="size-4 text-muted-foreground" />
        </button>

        <button
          type="button"
          aria-label="Notifications, 5 unread"
          className="relative flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <Bell className="size-5" />
          <span className="absolute right-1.5 top-1.5 flex min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold leading-none text-white">
            5
          </span>
        </button>

        <div className="h-8 w-px bg-border" aria-hidden="true" />

        <button
          type="button"
          className="flex items-center gap-3 rounded-lg py-1 pl-1 pr-2 transition-colors hover:bg-secondary"
        >
          <img
            src="/professional-man-headshot.png"
            alt="John Doe"
            className="size-9 rounded-full object-cover"
          />
          <span className="text-left leading-tight">
            <span className="block text-sm font-semibold text-foreground">John Doe</span>
            <span className="block text-xs text-muted-foreground">john.doe@example.com</span>
          </span>
          <ChevronDown className="size-4 text-muted-foreground" />
        </button>
      </div>
    </header>
  )
}
