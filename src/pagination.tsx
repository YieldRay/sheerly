import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type PaginationProps<T extends ElementType = 'nav'> = PolymorphicProps<T>

/**
 * Page navigation. Mark the current page's link with `isActive`.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `nav`).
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
export function Pagination<T extends ElementType = 'nav'>({
  as,
  className,
  ...props
}: PaginationProps<T>) {
  const Tag = as ?? 'nav'
  return (
    <Tag
      aria-label="pagination"
      className={cn('sheerly-pagination', className)}
      {...props}
    />
  )
}

export type PaginationContentProps<T extends ElementType = 'ul'> = PolymorphicProps<T>

/**
 * Polymorphic: pass `as` to change the rendered tag (defaults to `ul`).
 */
export function PaginationContent<T extends ElementType = 'ul'>({
  as,
  className,
  ...props
}: PaginationContentProps<T>) {
  const Tag = as ?? 'ul'
  return <Tag className={cn('sheerly-pagination-content', className)} {...props} />
}

export type PaginationItemProps<T extends ElementType = 'li'> = PolymorphicProps<T>

/**
 * Polymorphic: pass `as` to change the rendered tag (defaults to `li`).
 */
export function PaginationItem<T extends ElementType = 'li'>({
  as,
  className,
  ...props
}: PaginationItemProps<T>) {
  const Tag = as ?? 'li'
  return <Tag className={cn('sheerly-pagination-item', className)} {...props} />
}

export type PaginationLinkProps<T extends ElementType = 'a'> = PolymorphicProps<
  T,
  {
    /** Marks the current page (renders like the outline button). */
    isActive?: boolean
    'data-role'?: 'previous' | 'next'
    'data-size'?: 'sm' | 'lg'
  }
>

/**
 * Polymorphic: pass `as` to change the rendered tag (defaults to `a`, e.g.
 * `as={Link}` for a router link).
 */
export function PaginationLink<T extends ElementType = 'a'>({
  as,
  className,
  isActive,
  ...props
}: PaginationLinkProps<T>) {
  const Tag = as ?? 'a'
  return (
    <Tag
      aria-current={isActive ? 'page' : undefined}
      className={cn('sheerly-pagination-link', className)}
      {...props}
    />
  )
}

export type PaginationPreviousProps<T extends ElementType = 'a'> = PaginationLinkProps<T> & {
  /** Visible label. Children override it. */
  text?: string
}

/**
 * Polymorphic: pass `as` to change the rendered tag (defaults to `a`).
 */
export function PaginationPrevious<T extends ElementType = 'a'>({
  as,
  className,
  isActive,
  text = 'Previous',
  children,
  ...props
}: PaginationPreviousProps<T>) {
  const Tag = as ?? 'a'
  return (
    <Tag
      aria-label="Go to previous page"
      aria-current={isActive ? 'page' : undefined}
      data-role="previous"
      className={cn('sheerly-pagination-link', className)}
      {...props}
    >
      {children ?? text}
    </Tag>
  )
}

export type PaginationNextProps<T extends ElementType = 'a'> = PaginationPreviousProps<T>

/**
 * Polymorphic: pass `as` to change the rendered tag (defaults to `a`).
 */
export function PaginationNext<T extends ElementType = 'a'>({
  as,
  className,
  isActive,
  text = 'Next',
  children,
  ...props
}: PaginationNextProps<T>) {
  const Tag = as ?? 'a'
  return (
    <Tag
      aria-label="Go to next page"
      aria-current={isActive ? 'page' : undefined}
      data-role="next"
      className={cn('sheerly-pagination-link', className)}
      {...props}
    >
      {children ?? text}
    </Tag>
  )
}

export type PaginationEllipsisProps<T extends ElementType = 'span'> = PolymorphicProps<T>

/**
 * Collapsed-pages indicator. Decorative by default (`aria-hidden`); rendered
 * as `button`/`a` it drops that so an interactive trigger (e.g. a jump-to-page
 * menu) is exposed — supply the control's own name there.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `span`).
 */
export function PaginationEllipsis<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: PaginationEllipsisProps<T>) {
  const Tag = as ?? 'span'
  const decorative = Tag !== 'button' && Tag !== 'a'
  return (
    <Tag
      aria-hidden={decorative ? true : undefined}
      className={cn('sheerly-pagination-ellipsis', className)}
      {...props}
    >
      &hellip;
    </Tag>
  )
}
