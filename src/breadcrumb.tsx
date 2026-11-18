import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type BreadcrumbProps<T extends ElementType = 'nav'> = PolymorphicProps<T>

/**
 * A path hierarchy of links.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `nav`).
 *
 * @example
 * <Breadcrumb>
 *   <BreadcrumbList>
 *     <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
 *     <BreadcrumbSeparator />
 *     <BreadcrumbItem><BreadcrumbPage>Docs</BreadcrumbPage></BreadcrumbItem>
 *   </BreadcrumbList>
 * </Breadcrumb>
 */
export function Breadcrumb<T extends ElementType = 'nav'>({
  as,
  className,
  ...props
}: BreadcrumbProps<T>) {
  const Tag = as ?? 'nav'
  return (
    <Tag
      aria-label="breadcrumb"
      className={cn('sheerly-breadcrumb', className)}
      {...props}
    />
  )
}

export type BreadcrumbListProps<T extends ElementType = 'ol'> = PolymorphicProps<T>

/**
 * Polymorphic: pass `as` to change the rendered tag (defaults to `ol`).
 */
export function BreadcrumbList<T extends ElementType = 'ol'>({
  as,
  className,
  ...props
}: BreadcrumbListProps<T>) {
  const Tag = as ?? 'ol'
  return <Tag className={cn('sheerly-breadcrumb-list', className)} {...props} />
}

export type BreadcrumbItemProps<T extends ElementType = 'li'> = PolymorphicProps<T>

/**
 * Polymorphic: pass `as` to change the rendered tag (defaults to `li`).
 */
export function BreadcrumbItem<T extends ElementType = 'li'>({
  as,
  className,
  ...props
}: BreadcrumbItemProps<T>) {
  const Tag = as ?? 'li'
  return <Tag className={cn('sheerly-breadcrumb-item', className)} {...props} />
}

export type BreadcrumbLinkProps<T extends ElementType = 'a'> = PolymorphicProps<T>

/**
 * Polymorphic: pass `as` to change the rendered tag (defaults to `a`, e.g.
 * `as={Link}` for a router link).
 */
export function BreadcrumbLink<T extends ElementType = 'a'>({
  as,
  className,
  ...props
}: BreadcrumbLinkProps<T>) {
  const Tag = as ?? 'a'
  return <Tag className={cn('sheerly-breadcrumb-link', className)} {...props} />
}

export type BreadcrumbPageProps<T extends ElementType = 'span'> = PolymorphicProps<T>

/**
 * Polymorphic: pass `as` to change the rendered tag (defaults to `span`).
 */
export function BreadcrumbPage<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: BreadcrumbPageProps<T>) {
  const Tag = as ?? 'span'
  return (
    <Tag
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn('sheerly-breadcrumb-page', className)}
      {...props}
    />
  )
}

export type BreadcrumbSeparatorProps<T extends ElementType = 'li'> = PolymorphicProps<T>

/**
 * Polymorphic: pass `as` to change the rendered tag (defaults to `li`).
 */
export function BreadcrumbSeparator<T extends ElementType = 'li'>({
  as,
  className,
  ...props
}: BreadcrumbSeparatorProps<T>) {
  const Tag = as ?? 'li'
  return (
    <Tag
      role="presentation"
      aria-hidden="true"
      className={cn('sheerly-breadcrumb-separator', className)}
      {...props}
    />
  )
}

export type BreadcrumbEllipsisProps<T extends ElementType = 'span'> = PolymorphicProps<T>

/**
 * Collapsed-items indicator. Decorative by default (`role="presentation"` +
 * `aria-hidden`, labeled "More"); rendered as `button`/`a` it drops those so
 * an interactive trigger (e.g. a menu of the hidden crumbs) is exposed —
 * supply the control's own name there. Custom tags keep the decorative
 * defaults; pass role/aria-hidden to opt out.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `span`).
 */
export function BreadcrumbEllipsis<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: BreadcrumbEllipsisProps<T>) {
  const Tag = as ?? 'span'
  const decorative = Tag !== 'button' && Tag !== 'a'
  return (
    <Tag
      role={decorative ? 'presentation' : undefined}
      aria-hidden={decorative ? 'true' : undefined}
      aria-label={decorative ? 'More' : undefined}
      className={cn('sheerly-breadcrumb-ellipsis', className)}
      {...props}
    />
  )
}
