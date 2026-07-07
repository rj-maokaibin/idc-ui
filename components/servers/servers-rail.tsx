import {
  ArrowRight,
  CalendarClock,
  ChevronRight,
  Headphones,
  KeyRound,
  Repeat,
  ShoppingCart,
} from 'lucide-react'
import { serviceHealth } from '@/lib/servers-data'

const quickActions = [
  { label: 'Order New Service', icon: ShoppingCart },
  { label: 'Migrate a Service', icon: Repeat },
  { label: 'View Scheduled Tasks', icon: CalendarClock },
  { label: 'Manage SSH Keys', icon: KeyRound },
]

export function ServersRail() {
  return (
    <div className="flex flex-col gap-6">
      {/* Service Health */}
      <section className="rounded-xl border border-gray-200 bg-card p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-900">Service Health</h2>
          <a
            href="#"
            className="text-xs font-medium text-primary hover:underline"
          >
            View all
          </a>
        </div>

        <div className="space-y-3">
          {serviceHealth.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <span className="text-sm text-gray-600">{item.label}</span>
              <span className="text-xs font-medium text-emerald-600">
                {item.status}
              </span>
            </div>
          ))}
        </div>

        <a
          href="#"
          className="mt-4 flex items-center justify-center gap-1 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-gray-100"
        >
          View status page
          <ArrowRight className="size-3" />
        </a>
      </section>

      {/* Quick Actions */}
      <section className="rounded-xl border border-gray-200 bg-card p-5">
        <h2 className="mb-3 text-sm font-semibold text-gray-900">Quick Actions</h2>
        <ul className="space-y-2">
          {quickActions.map((action) => (
            <li key={action.label}>
              <a
                href="#"
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
              >
                <action.icon className="size-4 shrink-0 text-gray-400" strokeWidth={1.75} />
                <span className="flex-1">{action.label}</span>
                <ChevronRight className="size-4 shrink-0 text-gray-300" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Need Help */}
      <section className="rounded-xl border border-gray-200 bg-card p-5">
        <div className="mb-4 flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-gray-500">
            <Headphones className="size-5" strokeWidth={1.75} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-semibold text-gray-900">Need Help?</h2>
            <p className="mt-0.5 text-xs leading-relaxed text-gray-500">
              Our support team is available 24/7 to assist you.
            </p>
          </div>
        </div>
        <button
          type="button"
          className="w-full rounded-lg border border-primary/20 bg-primary/5 px-3 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/10"
        >
          Open a New Ticket
        </button>
      </section>
    </div>
  )
}
