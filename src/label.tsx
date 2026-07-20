import type { LabelHTMLAttributes } from 'react'
import { cn } from './utils/cn'

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  'data-disabled'?: 'true'
}

/**
 * A form label. Set `data-disabled="true"` to mute it.
 *
 * @example
 * <Label htmlFor="email">Email</Label>
 */
export function Label({ className, ...props }: LabelProps) {
  return <label className={cn('sheerly-label', className)} {...props} />
}
