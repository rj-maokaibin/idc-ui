import { CalendarClock } from 'lucide-react'
import { SectionCard, ServiceIcon } from './section-card'
import { StatusBadge } from './status-badge'
import { renewals } from '@/lib/dashboard-data'

export function RenewalsCard() {
  return (
    <SectionCard title="Upcoming Renewals" icon={CalendarClock} action="View all">
      <ul className="divide-y divide-border">
        {renewals.map((item) => (
          <li
            key={item.id}
            className="flex items-center gap-3 px-5 py-3.5 transition-colors hover:bg-secondary/50"
          >
            <ServiceIcon icon={item.icon} tone={item.iconTone} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">{item.name}</p>
              <p className="truncate text-xs text-muted-foreground">{item.hostname}</p>
            </div>
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-foreground">{item.date}</p>
              <p className="text-xs text-muted-foreground">{item.relative}</p>
            </div>
            <span className="hidden w-20 text-right text-sm font-medium text-foreground md:block">
              {item.price}
            </span>
            <StatusBadge tone="warning">Due</StatusBadge>
          </li>
        ))}
      </ul>
    </SectionCard>
  )
}
