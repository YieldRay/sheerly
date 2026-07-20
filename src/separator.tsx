import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type SeparatorProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { 'data-orientation'?: 'horizontal' | 'vertical' }
>

/**
 * A divider line. Set `data-orientation="vertical"` for a vertical rule.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`, e.g.
 * `as="hr"`).
 *
 * @example
 * <Separator />
 */
export function Separator<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: SeparatorProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-separator', className)} {...props} />
}
