import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type ScrollbarProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { 'data-orientation'?: 'vertical' | 'horizontal' }
>

/**
 * A scroll container with a thin, theme-tinted scrollbar (matching the select
 * picker). Set the element's own size + overflow inline, or use
 * `data-orientation` to have the matching overflow applied for you.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 *
 * @example
 * <Scrollbar data-orientation="vertical" style={{ maxHeight: 200 }}>…</Scrollbar>
 * <Scrollbar style={{ maxHeight: 200, overflowY: 'auto' }}>…</Scrollbar>
 */
export function Scrollbar<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: ScrollbarProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-scrollbar', className)} {...props} />
}
