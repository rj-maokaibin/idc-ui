import { MessagesSquare } from 'lucide-react'
import { SectionCard } from './section-card'
import { StatusBadge } from './status-badge'
import { tickets, type TicketStatus } from '@/lib/dashboard-data'

const statusMap: Record<TicketStatus, { label: string; tone: 'info' | 'success' | 'neutral' }> = {
  in_progress: { label: 'In Progress', tone: 'info' },
  answered: { label: 'Answered', tone: 'success' },
  closed: { label: 'Closed', tone: 'neutral' },
}

export function TicketsCard() {
  return (
    <SectionCard title="Recent Tickets" icon={MessagesSquare} action="View all">
      {/* Table header — desktop only */}
      <div className="hidden grid-cols-[110px_1fr_170px_110px] gap-4 border-b border-border px-5 py-2.5 text-xs font-medium uppercase tracking-wide text-muted-foreground md:grid">
        <span>Ticket ID</span>
        <span>Subject</span>
        <span>Updated</span>
        <span>Status</span>
      </div>

      <ul className="divide-y divide-border">
        {tickets.map((ticket) => {
          const status = statusMap[ticket.status]
          return (
            <li
              key={ticket.id}
              className="px-5 py-3.5 transition-colors hover:bg-secondary/50 md:grid md:grid-cols-[110px_1fr_170px_110px] md:items-center md:gap-4 md:py-3"
            >
              <a href="#" className="text-sm font-medium text-primary hover:underline">
                {ticket.id}
              </a>
              <p className="mt-1 text-sm text-foreground md:mt-0">{ticket.subject}</p>
              <p className="mt-1 text-xs text-muted-foreground md:mt-0 md:text-sm">
                {ticket.updated}
              </p>
              <div className="mt-2 md:mt-0">
                <StatusBadge tone={status.tone}>{status.label}</StatusBadge>
              </div>
            </li>
          )
        })}
      </ul>
    </SectionCard>
  )
}
