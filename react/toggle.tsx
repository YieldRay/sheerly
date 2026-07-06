import type { ButtonHTMLAttributes } from 'react'
import { cn } from './cn'

export interface ToggleProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  'data-variant'?: 'default' | 'outline'
  'data-size'?: 'sm' | 'default' | 'lg'
  'data-state'?: 'on' | 'off'
}

export function Toggle({ className, type = 'button', ...props }: ToggleProps) {
  return <button type={type} className={cn('sheerly-toggle', className)} {...props} />
}
