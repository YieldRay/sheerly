import type { HTMLAttributes } from 'react'
import { cn } from './cn'

export interface TypographyProps extends HTMLAttributes<HTMLDivElement> {}

/**
 * A prose wrapper. Unlike shadcn (per-element utility classes), Sheerly styles
 * every child element (h1–h4, p, a, blockquote, ul/ol, li, code, table, …) via
 * one `.sheerly-typography` class — just render semantic HTML inside it.
 */
export function Typography({ className, ...props }: TypographyProps) {
  return <div className={cn('sheerly-typography', className)} {...props} />
}
