import type { InputHTMLAttributes } from 'react'
import { cn } from './cn'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  'data-size'?: 'xs' | 'sm' | 'default' | 'lg'
}

export function Input({ className, ...props }: InputProps) {
  return <input className={cn('sheerly-input', className)} {...props} />
}
