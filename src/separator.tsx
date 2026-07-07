import type { HTMLAttributes } from 'react'
import { cn } from './cn'

export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
  'data-orientation'?: 'horizontal' | 'vertical'
}

export function Separator({ className, ...props }: SeparatorProps) {
  return <div className={cn('sheerly-separator', className)} {...props} />
}
