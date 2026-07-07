import type { HTMLAttributes } from 'react'
import { cn } from './cn'

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  'data-size'?: 'sm' | 'default' | 'md' | 'lg'
}

/**
 * Loading spinner. The glyph is embedded in CSS (masked ::before), so no SVG
 * child is needed — this renders a bare <span>. It inherits the current text
 * color. Pass an <svg> child if you prefer to ship your own icon.
 */
export function Spinner({ className, children, ...props }: SpinnerProps) {
  return (
    <span
      className={cn('sheerly-spinner', className)}
      role="status"
      aria-label="Loading"
      {...props}
    >
      {children}
    </span>
  )
}
