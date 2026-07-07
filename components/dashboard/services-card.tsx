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
            className="flex items-center gap-3 px-5 py-3.5 transition-colors hover:bg-gray-50"
          >
            <ServiceIcon icon={svc.icon} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-gray-900">{svc.name}</p>
              <p className="truncate text-xs text-gray-500">{svc.hostname}</p>
            </div>
            <StatusBadge tone="success" className="hidden sm:inline-flex">
              Active
            </StatusBadge>
            <span className="hidden w-24 text-right text-sm font-medium text-gray-900 sm:block">
              {svc.price}
            </span>
            <button
              type="button"
              aria-label={`Actions for ${svc.name}`}
              className="flex size-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
            >
              <MoreVertical className="size-4" />
            </button>
          </li>
        ))}
      </ul>
    </SectionCard>
  )
}
