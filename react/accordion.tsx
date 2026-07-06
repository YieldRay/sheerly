import type { DetailsHTMLAttributes, HTMLAttributes } from 'react'
import { cn } from './cn'

export type AccordionProps = DetailsHTMLAttributes<HTMLDetailsElement>

/** Native <details>. Set the same `name` on siblings for exclusive open. */
export function Accordion({ className, ...props }: AccordionProps) {
  return <details className={cn('sheerly-accordion', className)} {...props} />
}

export type AccordionContentProps = HTMLAttributes<HTMLDivElement>

export function AccordionContent({ className, ...props }: AccordionContentProps) {
  return <div className={cn('sheerly-accordion-content', className)} {...props} />
}
