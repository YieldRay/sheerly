import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type AlertProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { 'data-variant'?: 'default' | 'destructive' | 'success' | 'info' | 'warning' }
>

/**
 * A callout. The leading icon is embedded in CSS and swaps per `data-variant`.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 *
 * @example
 * <Alert data-variant="warning">
 *   <AlertTitle>Heads up</AlertTitle>
 *   <AlertDescription>Your session expires soon.</AlertDescription>
 * </Alert>
 */
export function Alert<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: AlertProps<T>) {
  const Tag = as ?? 'div'
  return (
    <Tag role="alert" className={cn('sheerly-alert', className)} {...props} />
  )
}

export type AlertTitleProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function AlertTitle<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: AlertTitleProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-alert-title', className)} {...props} />
}

export type AlertDescriptionProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function AlertDescription<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: AlertDescriptionProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-alert-description', className)} {...props} />
}

export type AlertActionProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function AlertAction<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: AlertActionProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-alert-action', className)} {...props} />
}
