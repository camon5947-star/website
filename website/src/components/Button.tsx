import * as React from 'react'
import { cn } from '../lib/utils'

type Variant = 'primary' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition',
        'focus:outline-none focus:ring-2 focus:ring-velaril-gray-300 focus:ring-offset-2',
        'disabled:pointer-events-none disabled:opacity-60',
        variant === 'primary' &&
          'bg-velaril-black text-white hover:bg-black/90 active:scale-[0.99] shadow-sm',
        variant === 'outline' &&
          'border border-velaril-gray-200 bg-white text-velaril-black hover:bg-velaril-gray-50 active:scale-[0.99]',
        variant === 'ghost' && 'bg-transparent text-velaril-black hover:bg-velaril-gray-100 active:scale-[0.99]',
        size === 'sm' && 'px-3 py-1.5 text-sm rounded-lg',
        size === 'lg' && 'px-5 py-3 text-base rounded-xl',
        className,
      )}
      {...props}
    />
  )
}

