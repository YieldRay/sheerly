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

/** The floating card. Give it `popover="hint"` and an `id` matched by the trigger's `interestfor`. */
export function HoverCardContent<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: HoverCardContentProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-hover-card-content', className)} {...props} />
}
