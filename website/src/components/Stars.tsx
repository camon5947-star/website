import { Star } from 'lucide-react'
import { cn } from '../lib/utils'

export function Stars({ value, className }: { value: number; className?: string }) {
  const full = Math.floor(value)
  const half = value - full >= 0.5
  return (
    <div className={cn('flex items-center gap-1', className)}>
      {Array.from({ length: 5 }).map((_, idx) => {
        const i = idx + 1
        const filled = i <= full || (i === full + 1 && half)
        return (
          <Star
            key={i}
            className={cn('h-4 w-4', filled ? 'fill-velaril-black text-velaril-black' : 'text-velaril-gray-300')}
          />
        )
      })}
    </div>
  )
}

