import { cn } from '@/lib/utils'

type Tone = 'success' | 'info' | 'warning' | 'danger' | 'neutral'

const toneStyles: Record<Tone, string> = {
  success: 'bg-success-muted text-success',
  info: 'bg-info-muted text-info',
  warning: 'bg-warning-muted text-warning',
  danger: 'bg-danger-muted text-danger',
  neutral: 'bg-secondary text-muted-foreground',
}

export function StatusBadge({
  tone,
  children,
  className,
}: {
  tone: Tone
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        toneStyles[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
