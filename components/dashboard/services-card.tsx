import { Layers, MoreVertical } from 'lucide-react'
import { SectionCard, ServiceIcon } from './section-card'
import { StatusBadge } from './status-badge'
import { services } from '@/lib/dashboard-data'

export function ServicesCard() {
  return (
    <SectionCard title="Your Services" icon={Layers} action="View all">
      <ul className="divide-y divide-border">
        {services.map((svc) => (
          <li
            key={svc.id}
            className="flex items-center gap-3 px-5 py-3.5 transition-colors hover:bg-secondary/50"
          >
            <ServiceIcon icon={svc.icon} tone={svc.iconTone} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">{svc.name}</p>
              <p className="truncate text-xs text-muted-foreground">{svc.hostname}</p>
            </div>
            <StatusBadge tone="success" className="hidden sm:inline-flex">
              Active
            </StatusBadge>
            <span className="hidden w-24 text-right text-sm font-medium text-foreground sm:block">
              {svc.price}
            </span>
            <button
              type="button"
              aria-label={`Actions for ${svc.name}`}
              className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <MoreVertical className="size-4" />
            </button>
          </li>
        ))}
      </ul>
    </SectionCard>
  )
}
