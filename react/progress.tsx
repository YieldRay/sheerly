import type { ProgressHTMLAttributes } from 'react'
import { cn } from './cn'

export interface ProgressProps extends ProgressHTMLAttributes<HTMLProgressElement> {
  'data-variant'?:
    | 'default'
    | 'blue'
    | 'green'
    | 'success'
    | 'red'
    | 'error'
    | 'amber'
    | 'warning'
  'data-size'?: 'sm' | 'default' | 'lg'
}

export function Progress({ className, ...props }: ProgressProps) {
  return <progress className={cn('sheerly-progress', className)} {...props} />
}
