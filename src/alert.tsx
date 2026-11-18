import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type AlertProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { 'data-variant'?: 'default' | 'destructive' | 'success' | 'info' | 'warning' }
>

/**
 * A callout. The leading icon is embedded in CSS and swaps per `data-variant`;
 * an <AlertIcon> child with content replaces it (the builtin shows while the
 * icon slot is absent or empty).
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

export type AlertIconProps<T extends ElementType = 'span'> = PolymorphicProps<T>

/**
 * Custom leading icon — content suppresses the CSS-embedded glyph; an empty
 * slot keeps the builtin. Decorative by default (`aria-hidden`).
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `span`,
 * e.g. `as={SomeIcon}` or `as="svg"`).
 */
export function AlertIcon<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: AlertIconProps<T>) {
  const Tag = as ?? 'span'
  return (
    <Tag
      aria-hidden="true"
      className={cn('sheerly-alert-icon', className)}
      {...props}
    />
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
