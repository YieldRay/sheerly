import type { InputHTMLAttributes } from 'react'
import { cn } from './utils/cn'

export interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'role'> {
  'data-size'?: 'default' | 'sm'
}

/**
 * A toggle switch (checkbox with `role="switch"`).
 *
 * @example
 * <Switch defaultChecked />
 */
export function Switch({ className, ...props }: SwitchProps) {
  return (
    <input
      type="checkbox"
      role="switch"
      className={cn('sheerly-switch', className)}
      {...props}
    />
  )
}
