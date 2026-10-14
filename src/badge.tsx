import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type BadgeProps<T extends ElementType = 'span'> = PolymorphicProps<
  T,
  {
    'data-variant'?:
      | 'default'
      | 'secondary'
      | 'destructive'
      | 'outline'
      | 'ghost'
      | 'link'
      | 'success'
      | 'warning'
      | 'error'
      | 'blue'
  }
>

/**
 * A pill-shaped label. Set `data-variant` for color.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `span`, e.g.
 * `as="a"` for a linkable badge).
 *
 * @example
 * <Badge data-variant="success">Active</Badge>
 */
export function Badge<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: BadgeProps<T>) {
  const Tag = as ?? 'span'
  return <Tag className={cn('sheerly-badge', className)} {...props} />
}
