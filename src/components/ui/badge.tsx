'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline'
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    const variantStyles = {
      default: 'bg-black text-white border-black',
      secondary: 'bg-gray-100 text-gray-900 border-gray-200',
      destructive: 'bg-red-500 text-white border-red-500',
      outline: 'bg-transparent text-gray-900 border-gray-300',
    }

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
          variantStyles[variant],
          className,
        )}
        {...props}
      >
        {children}
      </span>
    )
  },
)
Badge.displayName = 'Badge'

export { Badge }
