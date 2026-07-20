import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type SkeletonProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * A pulsing placeholder. Set width/height/border-radius inline.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 *
 * @example
 * <Skeleton style={{ width: 200, height: 20, borderRadius: 6 }} />
 */
export function Skeleton<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: SkeletonProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-skeleton', className)} {...props} />
}
