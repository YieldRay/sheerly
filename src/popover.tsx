import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type PopoverProps<T extends ElementType = 'span'> = PolymorphicProps<T>

/**
 * Wrapper carrying the anchor. Nest the trigger button + content inside.
 *
 * @example
 * <Popover>
 *   <Button commandfor="p" command="toggle-popover">Open</Button>
 *   <PopoverContent id="p" popover="">Place content here.</PopoverContent>
 * </Popover>
 *
 * Place the panel with --sheerly-position-area on the wrapper (any
 * <position-area>, default block-end; flips block/inline when out of room):
 *   style={{ '--sheerly-position-area': 'block-end span-inline-start' } as React.CSSProperties}
 */
export function Popover<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: PopoverProps<T>) {
  const Tag = as ?? 'span'
  return <Tag className={cn('sheerly-popover', className)} {...props} />
}

export type PopoverContentProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * The floating panel. Give it `popover` and an `id` matched by the trigger's
 * `commandfor`. Set the content margin with --sheerly-side-offset on the
 * content (default calc(var(--sheerly-spacing) * 1.5)):
 *   style={{ '--sheerly-side-offset': '0.25rem' } as React.CSSProperties}
 */
export function PopoverContent<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: PopoverContentProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-popover-content', className)} {...props} />
}

export type PopoverHeaderProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * A header row grouping a <PopoverTitle> and <PopoverDescription>.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 */
export function PopoverHeader<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: PopoverHeaderProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-popover-header', className)} {...props} />
}

export type PopoverTitleProps<T extends ElementType = 'h4'> = PolymorphicProps<T>

/**
 * The popover's heading.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `h4`).
 */
export function PopoverTitle<T extends ElementType = 'h4'>({
  as,
  className,
  ...props
}: PopoverTitleProps<T>) {
  const Tag = as ?? 'h4'
  return <Tag className={cn('sheerly-popover-title', className)} {...props} />
}

export type PopoverDescriptionProps<T extends ElementType = 'p'> = PolymorphicProps<T>

/**
 * Muted supporting text under a <PopoverTitle>.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `p`).
 */
export function PopoverDescription<T extends ElementType = 'p'>({
  as,
  className,
  ...props
}: PopoverDescriptionProps<T>) {
  const Tag = as ?? 'p'
  return <Tag className={cn('sheerly-popover-description', className)} {...props} />
}
