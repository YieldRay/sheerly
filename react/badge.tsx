import type { HTMLAttributes } from 'react'
import { cn } from './cn'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  'data-variant'?:
    | 'default'
    | 'secondary'
    | 'destructive'
    | 'outline'
    | 'ghost'
    | 'success'
    | 'warning'
    | 'error'
    | 'blue'
}

export function Badge({ className, ...props }: BadgeProps) {
  return <span className={cn('sheerly-badge', className)} {...props} />
}
