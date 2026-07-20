import type { HTMLAttributes } from 'react'
import { cn } from './utils/cn'

export type PopoverProps = HTMLAttributes<HTMLSpanElement>

/**
 * Wrapper carrying the anchor. Nest the trigger button + content inside.
 *
 * @example
 * <Popover>
 *   <Button commandfor="p" command="toggle-popover">Open</Button>
 *   <PopoverContent id="p" popover>Place content here.</PopoverContent>
 * </Popover>
 */
export function Popover({ className, ...props }: PopoverProps) {
  return <span className={cn('sheerly-popover', className)} {...props} />
}

export type PopoverContentProps = HTMLAttributes<HTMLDivElement>

/** The floating panel. Give it `popover` and an `id` matched by the trigger's `commandfor`. */
export function PopoverContent({ className, ...props }: PopoverContentProps) {
  return <div className={cn('sheerly-popover-content', className)} {...props} />
}
