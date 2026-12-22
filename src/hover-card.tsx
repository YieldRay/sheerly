import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type HoverCardProps<T extends ElementType = 'span'> = PolymorphicProps<T>

/**
 * Wrapper carrying the anchor. Nest the trigger + content inside.
 *
 * @example
 * <HoverCard>
 *   <a href="/user/ada" interestfor="hc">@ada</a>
 *   <HoverCardContent id="hc" popover="hint">Ada Lovelace — 1815</HoverCardContent>
 * </HoverCard>
 *
 * Place the card with --sheerly-position-area on the wrapper (any
 * <position-area>, default block-end; flips block/inline when out of room):
 *   style={{ '--sheerly-position-area': 'block-end span-inline-start' } as React.CSSProperties}
 * Open/close delay uses --sheerly-interest-delay on the wrapper or trigger
 * (default 0.2s):
 *   style={{ '--sheerly-interest-delay': '0.1s 0.3s' } as React.CSSProperties}
 */
export function HoverCard<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: HoverCardProps<T>) {
  const Tag = as ?? 'span'
  return <Tag className={cn('sheerly-hover-card', className)} {...props} />
}

export type HoverCardContentProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * The floating card. Give it `popover="hint"` and an `id` matched by the
 * trigger's `interestfor`. Set the content margin with --sheerly-side-offset
 * on the content (default calc(var(--sheerly-spacing) * 1.5)):
 *   style={{ '--sheerly-side-offset': '0.25rem' } as React.CSSProperties}
 */
export function HoverCardContent<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: HoverCardContentProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-hover-card-content', className)} {...props} />
}
