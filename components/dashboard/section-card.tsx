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
        'flex flex-col rounded-2xl border border-border bg-card shadow-sm',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
        <h2 className="flex items-center gap-2.5 text-base font-semibold text-foreground">
          <Icon className="size-5 text-muted-foreground" />
          {title}
        </h2>
        {action && (
          <a
            href="#"
            className="flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            {action}
            <ArrowRight className="size-4" />
          </a>
        )}
      </div>
      {children}
    </section>
  )
}

const iconToneStyles: Record<string, string> = {
  blue: 'bg-info-muted text-info',
  slate: 'bg-secondary text-foreground',
  sky: 'bg-sky-100 text-sky-600',
  indigo: 'bg-indigo-100 text-indigo-600',
}

export function ServiceIcon({
  icon: Icon,
  tone,
}: {
  icon: LucideIcon
  tone: string
}) {
  return (
    <span
      className={cn(
        'flex size-10 shrink-0 items-center justify-center rounded-xl',
        iconToneStyles[tone] ?? iconToneStyles.slate,
      )}
    >
      <Icon className="size-5" />
    </span>
  )
}
