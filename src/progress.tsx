import type { ProgressHTMLAttributes } from 'react'
import { cn } from './utils/cn'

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

/**
 * A determinate progress bar. Set `value` (and `max`, default 1).
 *
 * @example
 * <Progress value={60} max={100} data-variant="success" />
 */
export function Progress({ className, ...props }: ProgressProps) {
  return <progress className={cn('sheerly-progress', className)} {...props} />
}
