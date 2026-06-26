import { Star } from 'lucide-react'
import { cn } from '@/utils/cn'

interface ProductRatingProps {
  rating: number
  reviews?: number
  showCount?: boolean
  size?: 'sm' | 'default'
}

export function ProductRating({ rating, reviews, showCount = true, size = 'default' }: ProductRatingProps) {
  const stars = Array.from({ length: 5 }, (_, i) => i + 1)
  const starSize = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {stars.map((star) => (
          <Star
            key={star}
            className={cn(
              starSize,
              star <= Math.round(rating)
                ? 'fill-warm-400 text-warm-400'
                : 'fill-gray-200 text-gray-200'
            )}
          />
        ))}
      </div>
      <span className={cn('text-gray-500', size === 'sm' ? 'text-xs' : 'text-sm')}>
        {rating.toFixed(1)}
      </span>
      {showCount && reviews && (
        <span className={cn('text-gray-400', size === 'sm' ? 'text-xs' : 'text-sm')}>
          ({reviews})
        </span>
      )}
    </div>
  )
}
