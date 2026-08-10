import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type SpinnerProps<T extends ElementType = 'span'> = PolymorphicProps<
  T,
  { 'data-size'?: 'sm' | 'default' | 'md' | 'lg' }
>

/**
 * Loading spinner. The glyph is embedded in CSS (masked ::before), so no SVG
 * child is needed — this renders a bare <span>. It inherits the current text
 * color. Pass an <svg> child if you prefer to ship your own icon.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `span`).
 *
 * @example
 * <Spinner data-size="lg" />
 */
export function Spinner<T extends ElementType = 'span'>({
  as,
  className,
  children,
  ...props
}: SpinnerProps<T>) {
  const Tag = as ?? 'span'
  return (
    <Tag
      className={cn('sheerly-spinner', className)}
      role="status"
      aria-label="Loading"
      {...props}
    >
      {children}
    </Tag>
  )
}
