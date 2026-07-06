import type { HTMLAttributes, InputHTMLAttributes } from 'react'
import { cn } from './cn'

export type RadioGroupProps = HTMLAttributes<HTMLDivElement>

export function RadioGroup({ className, ...props }: RadioGroupProps) {
  return <div className={cn('sheerly-radio-group', className)} {...props} />
}

export type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

export function Radio({ className, ...props }: RadioProps) {
  return <input type="radio" className={cn('sheerly-radio', className)} {...props} />
}
