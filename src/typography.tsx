import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type TypographyProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * A prose wrapper. Unlike shadcn (per-element utility classes), Sheerly styles
 * every child element (h1–h4, p, a, blockquote, ul/ol, li, code, table, …) via
 * one `.sheerly-typography` class — just render semantic HTML inside it.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 *
 * @example
 * <Typography as="article">
 *   <h1>Title</h1>
 *   <p>Some <a href="#">prose</a> with a <code>token</code>.</p>
 * </Typography>
 */
export function Typography<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: TypographyProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-typography', className)} {...props} />
}
