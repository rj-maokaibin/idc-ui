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
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-900">Service Health</h2>
          <a
            href="#"
            className="text-xs font-medium text-primary hover:underline"
          >
            View all
          </a>
        </div>

        <div className="mt-4">
          <p className="flex items-center gap-2 text-sm font-medium text-gray-900">
            <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
            All Systems Operational
          </p>
          <p className="mt-0.5 pl-4 text-xs text-gray-400">Updated 2 minutes ago</p>
        </div>

        <ul className="mt-4 flex flex-col gap-2.5 border-t border-gray-200 pt-4">
          {serviceHealth.map((item) => (
            <li
              key={item.label}
              className="flex items-center justify-between text-sm"
            >
              <span className="text-gray-600">{item.label}</span>
              <span className="text-xs font-medium text-emerald-600">
                {item.status}
              </span>
            </li>
          ))}
        </ul>

        <a
          href="#"
          className="mt-4 flex items-center gap-1 text-xs font-medium text-primary hover:underline"
        >
          View status page
          <ArrowRight className="size-3.5" />
        </a>
      </section>

      {/* Quick Actions */}
      <section className="rounded-xl border border-gray-200 bg-card p-5">
        <h2 className="text-sm font-semibold text-gray-900">Quick Actions</h2>
        <ul className="mt-3 flex flex-col gap-1">
          {quickActions.map((action) => (
            <li key={action.label}>
              <a
                href="#"
                className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
              >
                <action.icon className="size-4 text-gray-400" strokeWidth={1.75} />
                {action.label}
                <ChevronRight className="ml-auto size-4 text-gray-300" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Need Help */}
      <section className="rounded-xl border border-gray-200 bg-card p-5">
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-gray-500">
            <Headphones className="size-5" strokeWidth={1.75} />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Need Help?</h2>
            <p className="mt-0.5 text-xs leading-relaxed text-gray-500">
              Our support team is available 24/7 to assist you.
            </p>
          </div>
        </div>
        <button
          type="button"
          className="mt-4 w-full rounded-lg border border-gray-200 bg-card px-3 py-2 text-sm font-semibold text-primary transition-colors hover:bg-gray-50"
        >
          Open a New Ticket
        </button>
      </section>
    </div>
  )
}
