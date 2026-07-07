import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  PauseCircle,
  Server,
  type LucideIcon,
} from 'lucide-react'
import { ArrowRight } from 'lucide-react'

interface StatCard {
  key: string
  label: string
  value: number
  icon: LucideIcon
  iconClass: string
}

const cards: StatCard[] = [
  {
    key: 'all',
    label: 'All Services',
    value: 18,
    icon: Server,
    iconClass: 'border-gray-200 bg-gray-50 text-gray-500',
  },
  {
    key: 'active',
    label: 'Active',
    value: 11,
    icon: CheckCircle2,
    iconClass: 'border-emerald-100 bg-emerald-50 text-emerald-600',
  },
  {
    key: 'provisioning',
    label: 'Provisioning',
    value: 2,
    icon: Clock,
    iconClass: 'border-amber-100 bg-amber-50 text-amber-600',
  },
  {
    key: 'suspended',
    label: 'Suspended',
    value: 2,
    icon: PauseCircle,
    iconClass: 'border-red-100 bg-red-50 text-red-600',
  },
  {
    key: 'issues',
    label: 'Issues',
    value: 1,
    icon: AlertTriangle,
    iconClass: 'border-gray-200 bg-gray-50 text-gray-500',
  },
]

export function ServerStatCards() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
      {cards.map((card) => (
        <button
          key={card.key}
          type="button"
          className="group flex flex-col rounded-xl border border-gray-200 bg-card p-4 text-left transition-shadow hover:shadow-sm"
        >
          <div className="flex items-center gap-3">
            <span
              className={`flex size-9 shrink-0 items-center justify-center rounded-lg border ${card.iconClass}`}
            >
              <card.icon className="size-[18px]" strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-gray-500">{card.label}</p>
              <p className="text-2xl font-semibold tracking-tight text-gray-900">
                {card.value}
              </p>
            </div>
          </div>
          <span className="mt-3 flex items-center gap-1 text-xs font-medium text-gray-400 transition-colors group-hover:text-gray-700">
            View all
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </button>
      ))}
    </div>
  )
}
