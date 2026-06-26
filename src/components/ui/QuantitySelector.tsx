import { Minus, Plus } from 'lucide-react'
import { cn } from '@/utils/cn'

interface QuantitySelectorProps {
  quantity: number
  onIncrease: () => void
  onDecrease: () => void
  min?: number
  max?: number
  size?: 'sm' | 'default'
}

export function QuantitySelector({
  quantity,
  onIncrease,
  onDecrease,
  min = 1,
  max = 99,
  size = 'default',
}: QuantitySelectorProps) {
  const btnSize = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10'
  const textSize = size === 'sm' ? 'text-sm' : 'text-base'

  return (
    <div className="flex items-center gap-1">
      <button
        onClick={onDecrease}
        disabled={quantity <= min}
        className={cn(
          btnSize,
          'flex items-center justify-center rounded-lg border border-gray-300',
          'hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors',
          'cursor-pointer'
        )}
      >
        <Minus className="w-4 h-4" />
      </button>
      <span
        className={cn(
          textSize,
          'font-semibold text-gray-800 w-10 text-center tabular-nums'
        )}
      >
        {quantity}
      </span>
      <button
        onClick={onIncrease}
        disabled={quantity >= max}
        className={cn(
          btnSize,
          'flex items-center justify-center rounded-lg border border-gray-300',
          'hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors',
          'cursor-pointer'
        )}
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  )
}
