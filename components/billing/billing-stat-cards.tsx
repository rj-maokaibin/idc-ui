import { ArrowDownRight, ArrowUpRight, Info } from 'lucide-react'
import { billingStats } from '@/lib/billing-data'
import { cn } from '@/lib/utils'

export function BillingStatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {billingStats.map((card) => (
        <div
          key={card.key}
          className="flex flex-col rounded-xl border border-gray-200 bg-card p-5"
        >
          <div className="flex items-start gap-3">
            <span
              className={cn(
                'flex size-10 shrink-0 items-center justify-center rounded-lg border',
                card.iconClass,
              )}
            >
              <card.icon className="size-5" strokeWidth={1.75} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1 text-xs font-medium text-gray-500">
                {card.label}
                <Info className="size-3 text-gray-300" />
              </p>
              <p className="mt-0.5 text-2xl font-semibold tracking-tight text-gray-900">
                {card.value}
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-gray-400">{card.sub}</span>
            {card.trend && (
              <span
                className={cn(
                  'flex items-center gap-0.5 text-xs font-medium',
                  card.trend.direction === 'up' ? 'text-emerald-600' : 'text-red-500',
                )}
              >
                {card.trend.direction === 'up' ? (
                  <ArrowUpRight className="size-3.5" />
                ) : (
                  <ArrowDownRight className="size-3.5" />
                )}
                {card.trend.value}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
