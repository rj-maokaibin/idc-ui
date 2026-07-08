import { ArrowRight, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export function SectionCard({
  title,
  icon: Icon,
  action,
  children,
  className,
}: {
  title: string
  icon: LucideIcon
  action?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section
      className={cn(
        'flex flex-col rounded-xl border border-gray-200 bg-card',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4 border-b border-gray-200 px-5 py-4">
        <h2 className="flex items-center gap-2.5 text-sm font-semibold text-gray-900">
          <Icon className="size-4 text-primary" />
          {title}
        </h2>
        {action && (
          <a
            href="#"
            className="flex items-center gap-1 text-xs font-medium text-gray-500 transition-colors hover:text-gray-900"
          >
            {action}
            <ArrowRight className="size-3.5" />
          </a>
        )}
      </div>
      {children}
    </section>
  )
}

export function ServiceIcon({
  icon: Icon,
}: {
  icon: LucideIcon
  tone?: string
}) {
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 text-primary">
      <Icon className="size-[18px]" strokeWidth={1.75} />
    </span>
  )
}
