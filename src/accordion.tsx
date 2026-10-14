import type { DetailsHTMLAttributes, ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type AccordionProps = DetailsHTMLAttributes<HTMLDetailsElement>

/**
 * Native <details>. Set the same `name` on siblings for exclusive open.
 *
 * @example
 * <Accordion name="faq">
 *   <summary>Is it accessible?</summary>
 *   <AccordionContent>Yes.</AccordionContent>
 * </Accordion>
 */
export function Accordion({ className, ...props }: AccordionProps) {
  return <details className={cn('sheerly-accordion', className)} {...props} />
}

export type AccordionContentProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function AccordionContent<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: AccordionContentProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-accordion-content', className)} {...props} />
}

export type AccordionGroupProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * Wraps sibling <Accordion> items in a bordered box: rounded border
 * container, items keep their dividers and get horizontal padding.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 *
 * @example
 * <AccordionGroup>
 *   <Accordion name="faq">…</Accordion>
 *   <Accordion name="faq">…</Accordion>
 * </AccordionGroup>
 */
export function AccordionGroup<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: AccordionGroupProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-accordion-group', className)} {...props} />
}
