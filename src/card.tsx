import type { ElementType } from 'react'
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

export type CardHeaderProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { 'data-border'?: boolean }
>

export function CardHeader<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: CardHeaderProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-card-header', className)} {...props} />
}

export type CardTitleProps<T extends ElementType = 'h3'> = PolymorphicProps<T>

export function CardTitle<T extends ElementType = 'h3'>({
  as,
  className,
  ...props
}: CardTitleProps<T>) {
  const Tag = as ?? 'h3'
  return <Tag className={cn('sheerly-card-title', className)} {...props} />
}

export type CardDescriptionProps<T extends ElementType = 'p'> = PolymorphicProps<T>

export function CardDescription<T extends ElementType = 'p'>({
  as,
  className,
  ...props
}: CardDescriptionProps<T>) {
  const Tag = as ?? 'p'
  return <Tag className={cn('sheerly-card-description', className)} {...props} />
}

export type CardActionProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function CardAction<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: CardActionProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-card-action', className)} {...props} />
}

export type CardContentProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function CardContent<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: CardContentProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-card-content', className)} {...props} />
}

export type CardFooterProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { 'data-direction'?: 'column' }
>

export function CardFooter<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: CardFooterProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-card-footer', className)} {...props} />
}
