import type { InputHTMLAttributes } from 'react'
import { cn } from './cn'

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

export function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <input type="checkbox" className={cn('sheerly-checkbox', className)} {...props} />
  )
}
