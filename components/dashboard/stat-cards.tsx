import { ChevronRight, FileText, MessageSquareText, Server, Wallet } from 'lucide-react'
import { stats } from '@/lib/dashboard-data'
import { cn } from '@/lib/utils'

interface StatConfig {
  label: string
  value: string
  hint: string
  icon: typeof Server
  iconClass: string
  valueClass: string
}

const cards: StatConfig[] = [
  {
    label: 'Active Services',
    value: String(stats.activeServices),
    hint: 'All services are running well',
    icon: Server,
    iconClass: 'bg-info-muted text-info',
    valueClass: 'text-primary',
  },
  {
    label: 'Unpaid Invoices',
    value: String(stats.unpaidInvoices),
    hint: `Total due ${stats.unpaidTotal}`,
    icon: FileText,
    iconClass: 'bg-warning-muted text-warning',
    valueClass: 'text-warning',
  },
  {
    label: 'Account Balance',
    value: stats.balance,
    hint: 'Available credit',
    icon: Wallet,
    iconClass: 'bg-success-muted text-success',
    valueClass: 'text-success',
  },
  {
    label: 'Open Tickets',
    value: String(stats.openTickets),
    hint: 'Requires your attention',
    icon: MessageSquareText,
    iconClass: 'bg-accent text-primary',
    valueClass: 'text-foreground',
  },
]

export function StatCards() {
  return (
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {cards.map((card) => (
        <button
          key={card.label}
          type="button"
          className="group flex flex-col rounded-2xl border border-border bg-card p-5 text-left shadow-sm transition-colors hover:border-primary/30"
        >
          <div className="flex items-start gap-3">
            <span
              className={cn(
                'flex size-11 shrink-0 items-center justify-center rounded-xl',
                card.iconClass,
              )}
            >
              <card.icon className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-muted-foreground">{card.label}</p>
              <p className={cn('mt-0.5 text-2xl font-bold tracking-tight', card.valueClass)}>
                {card.value}
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
            <span className="text-xs text-muted-foreground">{card.hint}</span>
            <ChevronRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>
      ))}
    </div>
  )
}
