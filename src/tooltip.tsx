import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'
import type { PositionArea } from './utils/position-area'
import { useCSSVar } from './utils/cssvar'

export type TooltipProps<T extends ElementType = 'span'> = PolymorphicProps<T>

/**
 * Wrapper carrying the anchor. Nest the trigger + content inside.
 *
 * @example
 * <Tooltip>
 *   <Button interestfor="tt">Hover me</Button>
 *   <TooltipContent id="tt" popover="hint">More info</TooltipContent>
 * </Tooltip>
 */
export function Tooltip<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: TooltipProps<T>) {
  const Tag = as ?? 'span'
  return <Tag className={cn('sheerly-tooltip', className)} {...props} />
}

export type TooltipContentProps<T extends ElementType = 'span'> = PolymorphicProps<
  T,
  {
    '--sheerly-position-area'?: PositionArea
    'data-arrow'?: boolean
  }
>

/** The floating label. Give it `popover="hint"` and an `id` matched by the trigger's `interestfor`. Pass `data-arrow` to show the arrow pointing at the trigger. */
export function TooltipContent<T extends ElementType = 'span'>({
  as,
  className,
  '--sheerly-position-area': positionArea,
  ...props
}: TooltipContentProps<T>) {
  const Tag = as ?? 'span'
  const { ref } = useCSSVar<HTMLSpanElement>('--sheerly-position-area', positionArea)
  return <Tag className={cn('sheerly-tooltip-content', className)} ref={ref} {...props} />
}
