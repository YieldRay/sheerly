import type { AnchorHTMLAttributes, ElementType, HTMLAttributes } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

/**
 * Page navigation. Mark the current page's link with `isActive`.
 *
 * @example
 * <Pagination>
 *   <PaginationContent>
 *     <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
 *     <PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem>
 *     <PaginationItem><PaginationNext href="#" /></PaginationItem>
 *   </PaginationContent>
 * </Pagination>
 */
export function Pagination({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      className={cn('sheerly-pagination', className)}
      {...props}
    />
  )
}

export function PaginationContent({
  className,
  ...props
}: HTMLAttributes<HTMLUListElement>) {
  return <ul className={cn('sheerly-pagination-content', className)} {...props} />
}

export function PaginationItem({ className, ...props }: HTMLAttributes<HTMLLIElement>) {
  return <li className={cn('sheerly-pagination-item', className)} {...props} />
}

export interface PaginationLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Marks the current page (renders like the outline button). */
  isActive?: boolean
  'data-role'?: 'previous' | 'next'
}

export function PaginationLink({
  className,
  isActive,
  ...props
}: PaginationLinkProps) {
  return (
    <a
      aria-current={isActive ? 'page' : undefined}
      className={cn('sheerly-pagination-link', className)}
      {...props}
    />
  )
}

export function PaginationPrevious({
  className,
  text = 'Previous',
  children,
  ...props
}: PaginationLinkProps & { text?: string }) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      data-role="previous"
      className={className}
      {...props}
    >
      {children ?? text}
    </PaginationLink>
  )
}

export function PaginationNext({
  className,
  text = 'Next',
  children,
  ...props
}: PaginationLinkProps & { text?: string }) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      data-role="next"
      className={className}
      {...props}
    >
      {children ?? text}
    </PaginationLink>
  )
}

export type PaginationEllipsisProps<T extends ElementType = 'span'> = PolymorphicProps<T>

export function PaginationEllipsis<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: PaginationEllipsisProps<T>) {
  const Tag = as ?? 'span'
  return (
    <Tag aria-hidden className={cn('sheerly-pagination-ellipsis', className)} {...props}>
      &hellip;
    </Tag>
  )
}
