import type { DetailsHTMLAttributes, ElementType, HTMLAttributes } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type CollapsibleProps = DetailsHTMLAttributes<HTMLDetailsElement>

/**
 * Native <details> — a single expand/collapse panel.
 *
 * @example
 * <Collapsible>
 *   <CollapsibleTrigger>Can I use this in my project?</CollapsibleTrigger>
 *   <CollapsibleContent>Yes. Free to use, no attribution required.</CollapsibleContent>
 * </Collapsible>
 */
export function Collapsible({ className, ...props }: CollapsibleProps) {
  return <details className={cn('sheerly-collapsible', className)} {...props} />
}

export type CollapsibleTriggerProps = HTMLAttributes<HTMLElement>

/**
 * Native <summary> — the click target that toggles the panel. Must be the
 * first child of <Collapsible>; the chevron is embedded in CSS and rotates
 * when open.
 */
export function CollapsibleTrigger({ className, ...props }: CollapsibleTriggerProps) {
  return <summary className={cn('sheerly-collapsible-trigger', className)} {...props} />
}

export type CollapsibleContentProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function CollapsibleContent<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: CollapsibleContentProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-collapsible-content', className)} {...props} />
}
