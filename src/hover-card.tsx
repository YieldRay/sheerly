import type { HTMLAttributes } from 'react'
import { cn } from './utils/cn'

export type HoverCardProps = HTMLAttributes<HTMLSpanElement>

/**
 * Wrapper carrying the anchor. Nest the trigger + content inside.
 *
 * @example
 * <HoverCard>
 *   <a href="/user/ada" interestfor="hc">@ada</a>
 *   <HoverCardContent id="hc" popover="hint">Ada Lovelace — 1815</HoverCardContent>
 * </HoverCard>
 */
export function HoverCard({ className, ...props }: HoverCardProps) {
  return <span className={cn('sheerly-hover-card', className)} {...props} />
}

export type HoverCardContentProps = HTMLAttributes<HTMLDivElement>

/** The floating card. Give it `popover="hint"` and an `id` matched by the trigger's `interestfor`. */
export function HoverCardContent({ className, ...props }: HoverCardContentProps) {
  return <div className={cn('sheerly-hover-card-content', className)} {...props} />
}
