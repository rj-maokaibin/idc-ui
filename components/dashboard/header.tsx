import { Bell, ChevronDown, Globe, Search } from 'lucide-react'

export function Header() {
  return (
    <header className="hidden h-16 shrink-0 items-center gap-4 border-b border-gray-200 bg-card px-6 lg:flex">
      <div className="relative max-w-md flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
        <input
          type="search"
          placeholder="Search services, invoices, tickets..."
          aria-label="Search"
          className="h-10 w-full rounded-lg border border-gray-200 bg-gray-50 pl-10 pr-14 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-300 focus:bg-card focus:outline-none focus:ring-2 focus:ring-gray-900/5"
        />
        <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded border border-gray-200 bg-card px-1.5 py-0.5 font-sans text-[11px] font-medium text-gray-400">
          ⌘ K
        </kbd>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg border border-gray-200 bg-card px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
        >
          <Globe className="size-4 text-gray-400" />
          English
          <ChevronDown className="size-4 text-gray-400" />
        </button>

        <button
          type="button"
          aria-label="Notifications, 5 unread"
          className="relative flex size-10 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
        >
          <Bell className="size-5" strokeWidth={1.75} />
          <span className="absolute right-1.5 top-1.5 flex min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold leading-none text-white">
            5
          </span>
        </button>

        <div className="h-8 w-px bg-gray-200" aria-hidden="true" />

        <button
          type="button"
          className="flex items-center gap-3 rounded-lg py-1 pl-1 pr-2 transition-colors hover:bg-gray-50"
        >
          <img
            src="/professional-man-headshot.png"
            alt="John Doe"
            className="size-9 rounded-full object-cover"
          />
          <span className="text-left leading-tight">
            <span className="block text-sm font-semibold text-gray-900">John Doe</span>
            <span className="block text-xs text-gray-500">john.doe@example.com</span>
          </span>
          <ChevronDown className="size-4 text-gray-400" />
        </button>
      </div>
    </header>
  )
}
