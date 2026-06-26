import { cn } from '@/utils/cn'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'promotion' | 'success' | 'warning'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap',
        variant === 'default' && 'bg-primary-100 text-primary-800',
        variant === 'promotion' && 'bg-red-100 text-red-700',
        variant === 'success' && 'bg-green-100 text-green-700',
        variant === 'warning' && 'bg-warm-100 text-warm-700',
        className
      )}
    >
      {children}
    </span>
  )
}
