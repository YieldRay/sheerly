import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type ScrollerProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  {
    'data-orientation'?: 'horizontal' | 'vertical'
    'data-affordance'?: 'fade' | 'none'
    'data-button-visibility'?: 'auto' | 'always'
  }
>

/**
 * A generic overflow container: the scrollbar is hidden and the browser
 * generates chevron buttons that appear while their direction has more
 * content — on hover/keyboard focus for hover-capable pointers, always on
 * touch, where hover never fires. Pass `data-affordance="fade"` for gradient
 * edge fades instead of buttons, `"none"` for plain scrolling,
 * `data-orientation="vertical"` to scroll on the block axis, and
 * `data-button-visibility="always"` to force always-on for every pointer.
 *
 * Children lay out in a flex row and keep their size — set widths, height,
 * gap, and any scroll snapping yourself. Size the chevrons to their row with
 * `--sheerly-scroll-button-size` (default 2rem, minimum 24px for target
 * size) — edge placement and centering follow it. The chevrons float just
 * outside the frame: leave the scroller room, and inside a scrolling pane
 * add `contain: paint` so they clip to it.
 *
 * @example
 * <Scroller style={{ maxWidth: '20rem', gap: '0.5rem', '--sheerly-scroll-button-size': '1.5rem' } as React.CSSProperties}>
 *   {tags.map((tag) => <span key={tag} className="sheerly-badge">{tag}</span>)}
 * </Scroller>
 */
export function Scroller<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: ScrollerProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-scroller', className)} {...props} />
}
