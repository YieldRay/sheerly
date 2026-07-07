import type { HTMLAttributes } from 'react'
import { cn } from './cn'

export type SkeletonProps = HTMLAttributes<HTMLDivElement>

export function Skeleton({ className, ...props }: SkeletonProps) {
  return <div className={cn('sheerly-skeleton', className)} {...props} />
}
