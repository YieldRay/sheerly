import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'
import type { PositionArea } from './utils/position-area'
import { useCSSVar } from './utils/cssvar'

export type PopoverProps<T extends ElementType = 'span'> = PolymorphicProps<T>

/**
 * Wrapper carrying the anchor. Nest the trigger button + content inside.
 *
 * @example
 * <Popover>
 *   <Button commandfor="p" command="toggle-popover">Open</Button>
 *   <PopoverContent id="p" popover>Place content here.</PopoverContent>
 * </Popover>
 */
export function Popover<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: PopoverProps<T>) {
  const Tag = as ?? 'span'
  return <Tag className={cn('sheerly-popover', className)} {...props} />
}

export type PopoverContentProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { '--sheerly-position-area'?: PositionArea }
>

/** The floating panel. Give it `popover` and an `id` matched by the trigger's `commandfor`. */
export function PopoverContent<T extends ElementType = 'div'>({
  as,
  className,
  '--sheerly-position-area': positionArea,
  ...props
}: PopoverContentProps<T>) {
  const Tag = as ?? 'div'
  const { ref } = useCSSVar<HTMLDivElement>('--sheerly-position-area', positionArea)
  return <Tag className={cn('sheerly-popover-content', className)} ref={ref} {...props} />
}
