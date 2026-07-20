import type { InputHTMLAttributes } from 'react'
import { cn } from './utils/cn'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  'data-size'?: 'xs' | 'sm' | 'default' | 'lg'
}

/**
 * A text input. Set `aria-invalid` for the error ring; `data-size` for height.
 *
 * @example
 * <Input type="email" placeholder="you@example.com" />
 */
export function Input({ className, ...props }: InputProps) {
  return <input className={cn('sheerly-input', className)} {...props} />
}
