import type { HTMLAttributes } from 'react'
import { cn } from './utils/cn'

export type CarouselProps = HTMLAttributes<HTMLDivElement>

/**
 * Pure-CSS carousel. The element itself is the scroll container — put
 * `<CarouselItem>`s (or any children) directly inside. The browser generates
 * the prev/next buttons and the dot markers via `::scroll-button()` /
 * `::scroll-marker` — no JS.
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
export function Carousel({ className, ...props }: CarouselProps) {
  return <div className={cn('sheerly-carousel', className)} {...props} />
}

export interface CarouselItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Accessible name for this slide's generated scroll marker (WCAG). */
  'data-name'?: string
}

/** A slide. Defaults to `width: 100%` (one per page); override via `style`/`className`. */
export function CarouselItem({ className, ...props }: CarouselItemProps) {
  return <div className={cn('sheerly-carousel-item', className)} {...props} />
}
