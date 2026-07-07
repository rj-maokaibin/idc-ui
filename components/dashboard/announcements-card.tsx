import { Megaphone } from 'lucide-react'
import { SectionCard } from './section-card'
import { announcements } from '@/lib/dashboard-data'

export function AnnouncementsCard() {
  return (
    <SectionCard title="Latest Announcements" icon={Megaphone} action="View all">
      <ul className="divide-y divide-border">
        {announcements.map((item) => (
          <li key={item.id} className="flex gap-3 px-5 py-4">
            <span
              className="mt-1.5 size-2 shrink-0 rounded-full bg-primary"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm font-semibold text-foreground text-pretty">
                  {item.title}
                </h3>
                <span className="shrink-0 text-xs text-muted-foreground">{item.date}</span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground text-pretty">
                {item.body}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </SectionCard>
  )
}
