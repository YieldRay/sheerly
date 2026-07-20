import type { ElementType, HTMLAttributes } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type CardProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { 'data-size'?: 'default' | 'sm' }
>

/**
 * A surface container. Compose with the sub-parts below.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 *
 * @example
 * <Card as="article">
 *   <CardHeader>
 *     <CardTitle>Notifications</CardTitle>
 *     <CardDescription>You have 3 unread.</CardDescription>
 *   </CardHeader>
 *   <CardContent>…</CardContent>
 * </Card>
 */
export function Card<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: CardProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-card', className)} {...props} />
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('sheerly-card-header', className)} {...props} />
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn('sheerly-card-title', className)} {...props} />
}

export function CardDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('sheerly-card-description', className)} {...props} />
}

export function CardAction({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('sheerly-card-action', className)} {...props} />
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('sheerly-card-content', className)} {...props} />
}

export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  'data-direction'?: 'column'
}

export function CardFooter({ className, ...props }: CardFooterProps) {
  return <div className={cn('sheerly-card-footer', className)} {...props} />
}
