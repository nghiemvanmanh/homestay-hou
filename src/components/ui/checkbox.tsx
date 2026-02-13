'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  onCheckedChange?: (checked: boolean) => void
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, onCheckedChange, checked, ...props }, ref) => {
    return (
      <input
        type="checkbox"
        ref={ref}
        checked={checked}
        onChange={(e) => onCheckedChange?.(e.target.checked)}
        className={cn(
          'peer h-4 w-4 shrink-0 rounded border border-gray-300 bg-white',
          'focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2',
          'disabled:cursor-not-allowed disabled:opacity-50',
          'checked:bg-black checked:border-black',
          'appearance-none cursor-pointer',
          'relative',
          // Custom checkmark using CSS
          'after:content-[""] after:absolute after:hidden after:left-[5px] after:top-[2px]',
          'after:w-[5px] after:h-[10px] after:border-white after:border-r-2 after:border-b-2 after:rotate-45',
          'checked:after:block',
          className,
        )}
        {...props}
      />
    )
  },
)
Checkbox.displayName = 'Checkbox'

export { Checkbox }
