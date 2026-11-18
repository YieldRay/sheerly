import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type CarouselProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  {
    'data-orientation'?: 'horizontal' | 'vertical'
    'data-align'?: 'start' | 'center' | 'end'
  }
>

/**
 * Pure-CSS carousel. The element itself is the scroll container — put
 * `<CarouselItem>`s (or any children) directly inside. It composes the
 * Scroller: the browser generates the prev/next buttons via
 * `::scroll-button()`; this component adds the dot markers
 * (`::scroll-marker`) and mandatory snapping — no JS. Pass
 * `data-orientation="vertical"` for a vertical carousel and `data-align` to
 * change the snap alignment.
 *
 * `<CarouselItem>` defaults to `width: 100%` (one slide per page); override
 * with your own `width` (e.g. `50%` for two) plus a height / aspect-ratio. The
 * component sets no gap on purpose (a fixed basis + gap breaks first/last
 * snapping, so the prev/next buttons wouldn't disable and end dots wouldn't
 * highlight).
 *
 * @example
 * <Carousel>
 *   <CarouselItem data-name="Slide 1">…</CarouselItem>
 *   <CarouselItem data-name="Slide 2">…</CarouselItem>
 * </Carousel>
 */
export function Carousel<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: CarouselProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-carousel', 'sheerly-scroller', className)} {...props} />
}

export type CarouselItemProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { /** Accessible name for this slide's generated scroll marker (WCAG). */ 'data-name'?: string }
>

/** A slide. Defaults to `width: 100%` (one per page); override via `style`/`className`. */
export function CarouselItem<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: CarouselItemProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-carousel-item', className)} {...props} />
}
