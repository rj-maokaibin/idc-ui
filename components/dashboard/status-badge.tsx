import { cn } from '@/lib/utils'

export type Tone = 'success' | 'info' | 'warning' | 'danger' | 'neutral'

const dotStyles: Record<Tone, string> = {
  success: 'bg-emerald-500',
  info: 'bg-blue-500',
  warning: 'bg-amber-500',
  danger: 'bg-red-500',
  neutral: 'bg-gray-400',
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
        'inline-flex items-center gap-1.5 text-xs font-medium text-gray-600',
        className,
      )}
    >
      <span
        className={cn('size-1.5 shrink-0 rounded-full', dotStyles[tone])}
        aria-hidden="true"
      />
      {children}
    </span>
  )
}
