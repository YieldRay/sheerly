import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type TooltipProps<T extends ElementType = 'span'> = PolymorphicProps<T>

/**
 * Wrapper carrying the anchor. Nest the trigger + content inside.
 *
 * @example
 * <Tooltip>
 *   <Button interestfor="tt">Hover me</Button>
 *   <TooltipContent id="tt" popover="hint">More info</TooltipContent>
 * </Tooltip>
 *
 * Place the tooltip with --sheerly-position-area on the wrapper (any
 * <position-area>, default block-start; flips block/inline when out of room):
 *   style={{ '--sheerly-position-area': 'block-start span-inline-end' } as React.CSSProperties}
 * Open/close delay uses --sheerly-interest-delay on the wrapper or trigger
 * (default 0s):
 *   style={{ '--sheerly-interest-delay': '0.1s 0.3s' } as React.CSSProperties}
 */
export function Tooltip<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: TooltipProps<T>) {
  const Tag = as ?? 'span'
  return <Tag className={cn('sheerly-tooltip', className)} {...props} />
}

export type TooltipContentProps<T extends ElementType = 'span'> = PolymorphicProps<T>

/**
 * The floating label. Give it `popover="hint"` and an `id` matched by the
 * trigger's `interestfor`. Set the content margin with --sheerly-side-offset
 * on the content (default calc(var(--sheerly-spacing) * 1.5)):
 *   style={{ '--sheerly-side-offset': '0.25rem' } as React.CSSProperties}
 */
export function TooltipContent<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: TooltipContentProps<T>) {
  const Tag = as ?? 'span'
  return <Tag className={cn('sheerly-tooltip-content', className)} {...props} />
}
