import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type ButtonGroupProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { 'data-orientation'?: 'horizontal' | 'vertical' }
>

/**
 * A container that groups related buttons (or inputs) together, fusing their
 * shared borders. Nest <ButtonGroup>s to space sub-groups apart instead. Pass
 * `data-orientation="vertical"` to stack children top to bottom.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 *
 * @example
 * <ButtonGroup aria-label="Text formatting">
 *   <Button variant="outline">Bold</Button>
 *   <Button variant="outline">Italic</Button>
 * </ButtonGroup>
 */
export function ButtonGroup<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: ButtonGroupProps<T>) {
  const Tag = as ?? 'div'
  return <Tag role="group" className={cn('sheerly-button-group', className)} {...props} />
}

export type ButtonGroupTextProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * A label-like segment fused into a <ButtonGroup>.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`, e.g.
 * `as="label"` next to an input).
 */
export function ButtonGroupText<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: ButtonGroupTextProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-button-group-text', className)} {...props} />
}

export type ButtonGroupSeparatorProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { 'data-orientation'?: 'horizontal' | 'vertical' }
>

/**
 * A 1px divider between fused buttons — recommended for variants without a
 * border (secondary, muted). Renders a vertical divider (for horizontal
 * groups) by default; pass `data-orientation="horizontal"` in vertical groups.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 */
export function ButtonGroupSeparator<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: ButtonGroupSeparatorProps<T>) {
  const Tag = as ?? 'div'
  return (
    <Tag role="separator" className={cn('sheerly-button-group-separator', className)} {...props} />
  )
}
