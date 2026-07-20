import type { AnchorHTMLAttributes, HTMLAttributes, OlHTMLAttributes } from 'react'
import { cn } from './utils/cn'

/**
 * A path hierarchy of links.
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
export function Breadcrumb({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <nav
      aria-label="breadcrumb"
      className={cn('sheerly-breadcrumb', className)}
      {...props}
    />
  )
}

export function BreadcrumbList({ className, ...props }: OlHTMLAttributes<HTMLOListElement>) {
  return <ol className={cn('sheerly-breadcrumb-list', className)} {...props} />
}

export function BreadcrumbItem({ className, ...props }: HTMLAttributes<HTMLLIElement>) {
  return <li className={cn('sheerly-breadcrumb-item', className)} {...props} />
}

export function BreadcrumbLink({ className, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={cn('sheerly-breadcrumb-link', className)} {...props} />
}

export function BreadcrumbPage({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn('sheerly-breadcrumb-page', className)}
      {...props}
    />
  )
}

export function BreadcrumbSeparator({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLLIElement>) {
  return (
    <li
      role="presentation"
      aria-hidden="true"
      className={cn('sheerly-breadcrumb-separator', className)}
      {...props}
    >
      {children}
    </li>
  )
}

export function BreadcrumbEllipsis({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      role="presentation"
      aria-hidden="true"
      aria-label="More"
      className={cn('sheerly-breadcrumb-ellipsis', className)}
      {...props}
    >
      {children}
    </span>
  )
}
