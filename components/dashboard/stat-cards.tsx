import { ChevronRight, FileText, MessageSquareText, Server, Wallet } from 'lucide-react'
import { stats } from '@/lib/dashboard-data'

interface StatConfig {
  label: string
  value: string
  hint: string
  icon: typeof Server
}

const cards: StatConfig[] = [
  {
    label: 'Active Services',
    value: String(stats.activeServices),
    hint: 'All services are running well',
    icon: Server,
  },
  {
    label: 'Unpaid Invoices',
    value: String(stats.unpaidInvoices),
    hint: `Total due ${stats.unpaidTotal}`,
    icon: FileText,
  },
  {
    label: 'Account Balance',
    value: stats.balance,
    hint: 'Available credit',
    icon: Wallet,
  },
  {
    label: 'Open Tickets',
    value: String(stats.openTickets),
    hint: 'Requires your attention',
    icon: MessageSquareText,
  },
]

export function StatCards() {
  return (
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {cards.map((card) => (
        <button
          key={card.label}
          type="button"
          className="group flex flex-col rounded-xl border border-gray-200 bg-card p-5 text-left transition-shadow hover:shadow-sm"
        >
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 text-primary">
              <card.icon className="size-[18px]" strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-500">{card.label}</p>
              <p className="mt-0.5 text-2xl font-semibold tracking-tight text-gray-900">
                {card.value}
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-3">
            <span className="text-xs text-gray-500">{card.hint}</span>
            <ChevronRight className="size-4 text-gray-400 transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>
      ))}
    </div>
  )
}
