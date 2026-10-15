import type { ElementType, LabelHTMLAttributes } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type ToggleGroupProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  {
    'data-variant'?: 'default' | 'outline'
    'data-size'?: 'sm' | 'default' | 'lg'
    'data-orientation'?: 'horizontal' | 'vertical'
    /** Item gap in `--sheerly-spacing` units (default 2). `0` fuses items into a connected bar. */
    'data-spacing'?: number
  }
>

/**
 * A row (or column) of two-state toggle items. Selection mode comes from the
 * nested inputs — radios sharing one `name` for single selection, checkboxes
 * for multiple — so there is no `data-type` and no JS.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 *
 * @example
 * <ToggleGroup data-variant="outline" data-spacing={0} aria-label="Text alignment">
 *   <ToggleGroupItem><input type="radio" name="align" value="left" /> Left</ToggleGroupItem>
 *   <ToggleGroupItem><input type="radio" name="align" value="center" /> Center</ToggleGroupItem>
 *   <ToggleGroupItem><input type="radio" name="align" value="right" /> Right</ToggleGroupItem>
 * </ToggleGroup>
 */
export function ToggleGroup<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: ToggleGroupProps<T>) {
  const Tag = as ?? 'div'
  return <Tag role="group" className={cn('sheerly-toggle-group', className)} {...props} />
}

export interface ToggleGroupItemProps extends LabelHTMLAttributes<HTMLLabelElement> {
  'data-variant'?: 'default' | 'outline'
  'data-size'?: 'sm' | 'default' | 'lg'
}

/**
 * One toggle in a <ToggleGroup>. Renders a <label> wrapping a visually hidden
 * radio/checkbox input (pass the input as the first child); the label
 * reflects :checked / :disabled from it, so no JS is needed.
 *
 * @example
 * <ToggleGroupItem aria-label="Toggle bold">
 *   <input type="checkbox" value="bold" /> <BoldIcon />
 * </ToggleGroupItem>
 */
export function ToggleGroupItem({ className, ...props }: ToggleGroupItemProps) {
  return <label className={cn('sheerly-toggle-group-item', className)} {...props} />
}
