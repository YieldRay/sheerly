import type { LabelHTMLAttributes } from 'react'
import { cn } from './cn'

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  'data-disabled'?: 'true'
}

export function Label({ className, ...props }: LabelProps) {
  return <label className={cn('sheerly-label', className)} {...props} />
}
