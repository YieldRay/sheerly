import type { HTMLAttributes } from 'react'
import { cn } from './utils/cn'

export type TooltipProps = HTMLAttributes<HTMLSpanElement>

/**
 * Wrapper carrying the anchor. Nest the trigger + content inside.
 *
 * @example
 * <Tooltip>
 *   <Button interestfor="tt">Hover me</Button>
 *   <TooltipContent id="tt" popover="hint">More info</TooltipContent>
 * </Tooltip>
 */
export function Tooltip({ className, ...props }: TooltipProps) {
  return <span className={cn('sheerly-tooltip', className)} {...props} />
}

export type TooltipContentProps = HTMLAttributes<HTMLSpanElement>

/** The floating label. Give it `popover="hint"` and an `id` matched by the trigger's `interestfor`. */
export function TooltipContent({ className, ...props }: TooltipContentProps) {
  return <span className={cn('sheerly-tooltip-content', className)} {...props} />
}
