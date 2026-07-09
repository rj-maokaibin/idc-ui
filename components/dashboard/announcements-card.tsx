import { Megaphone } from 'lucide-react'
import { SectionCard } from './section-card'
import { announcements } from '@/lib/dashboard-data'

export function AnnouncementsCard() {
  return (
    <SectionCard title="Latest Announcements" icon={Megaphone} action="View all">
      <ul className="divide-y divide-gray-200">
        {announcements.map((item) => (
          <li key={item.id} className="group flex gap-3 px-5 py-4">
            <span
              className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <h3 className="cursor-pointer text-sm font-medium text-gray-900 text-pretty transition-colors group-hover:text-primary">
                  {item.title}
                </h3>
                <span className="shrink-0 text-xs text-gray-400">{item.date}</span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-gray-500 text-pretty">
                {item.body}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </SectionCard>
  )
}
