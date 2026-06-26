import { cn } from '@/utils/cn'

interface PriceDisplayProps {
  price: number
  promotionalPrice?: number | null
  size?: 'sm' | 'default' | 'lg'
  className?: string
}

export function PriceDisplay({ price, promotionalPrice, size = 'default', className }: PriceDisplayProps) {
  const priceClass = {
    sm: 'text-sm',
    default: 'text-lg',
    lg: 'text-2xl',
  }

  const oldPriceClass = {
    sm: 'text-xs',
    default: 'text-sm',
    lg: 'text-base',
  }

  return (
    <div className={cn('flex flex-wrap items-baseline gap-1.5', className)}>
      {promotionalPrice && (
        <span className={cn('text-gray-400 line-through', oldPriceClass[size])}>
          R$ {price.toFixed(2)}
        </span>
      )}
      <span className={cn('font-bold text-primary-700', priceClass[size])}>
        R$ {(promotionalPrice ?? price).toFixed(2)}
      </span>
    </div>
  )
}
