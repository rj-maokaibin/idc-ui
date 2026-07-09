import { billingOverview } from '@/lib/billing-data'
import { cn } from '@/lib/utils'

const valueTone: Record<string, string> = {
  default: 'text-gray-900',
  success: 'text-emerald-600',
  danger: 'text-red-500',
  warning: 'text-amber-600',
  primary: 'text-primary',
}

const labelTone: Record<string, string> = {
  default: 'text-gray-600',
  success: 'text-gray-600',
  danger: 'text-gray-600',
  warning: 'text-amber-600',
  primary: 'text-gray-600',
}

export function BillingOverview() {
  return (
    <section className="flex flex-col rounded-xl border border-gray-200 bg-card">
      <div className="px-5 py-4">
        <h2 className="text-sm font-semibold text-gray-900">Billing Overview</h2>
      </div>
      <div className="flex flex-1 flex-col px-5 pb-5">
        <ul className="flex flex-col">
          {billingOverview.slice(0, 4).map((row) => (
            <li
              key={row.label}
              className="flex items-center justify-between py-3.5 text-sm"
            >
              <span className={cn('font-medium', labelTone[row.tone])}>
                {row.label}
              </span>
              <span className={cn('font-semibold', valueTone[row.tone])}>
                {row.value}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between border-t border-gray-200 pt-4 text-sm">
          <span className="font-medium text-gray-600">Available Credit</span>
          <span className="font-semibold text-gray-900">
            {billingOverview[4].value}
          </span>
        </div>
      </div>
    </section>
  )
}
