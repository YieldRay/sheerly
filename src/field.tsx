import type {
  ElementType,
  FieldsetHTMLAttributes,
  HTMLAttributes,
  LabelHTMLAttributes,
} from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type FieldProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  {
    'data-orientation'?: 'horizontal' | 'responsive'
    'data-invalid'?: 'true'
    'data-disabled'?: 'true'
  }
>

/**
 * A form field: label, control, description, and error message.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 *
 * @example
 * <Field>
 *   <FieldLabel htmlFor="email">Email</FieldLabel>
 *   <Input id="email" />
 *   <FieldDescription>We never share it.</FieldDescription>
 *   <FieldError>Enter a valid email.</FieldError>
 * </Field>
 */
export function Field<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: FieldProps<T>) {
  const Tag = as ?? 'div'
  return <Tag role="group" className={cn('sheerly-field', className)} {...props} />
}

export type FieldGroupProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function FieldGroup<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: FieldGroupProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-field-group', className)} {...props} />
}

export type FieldSetProps = FieldsetHTMLAttributes<HTMLFieldSetElement>

/** Native <fieldset> — semantic group, usually wrapping a FieldGroup. */
export function FieldSet({ className, ...props }: FieldSetProps) {
  return <fieldset className={cn('sheerly-field-set', className)} {...props} />
}

export interface FieldLegendProps extends HTMLAttributes<HTMLLegendElement> {
  'data-variant'?: 'label'
}

/** Native <legend> — a fieldset's heading; data-variant="label" shrinks it. */
export function FieldLegend({ className, ...props }: FieldLegendProps) {
  return <legend className={cn('sheerly-field-legend', className)} {...props} />
}

export type FieldContentProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function FieldContent<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: FieldContentProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-field-content', className)} {...props} />
}

export type FieldLabelProps = LabelHTMLAttributes<HTMLLabelElement>

/** Native <label>. Wrap a Field in it to make a bordered choice card. */
export function FieldLabel({ className, ...props }: FieldLabelProps) {
  return <label className={cn('sheerly-field-label', className)} {...props} />
}

export type FieldTitleProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function FieldTitle<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: FieldTitleProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-field-title', className)} {...props} />
}

export type FieldDescriptionProps<T extends ElementType = 'p'> = PolymorphicProps<T>

export function FieldDescription<T extends ElementType = 'p'>({
  as,
  className,
  ...props
}: FieldDescriptionProps<T>) {
  const Tag = as ?? 'p'
  return <Tag className={cn('sheerly-field-description', className)} {...props} />
}

export type FieldErrorProps<T extends ElementType = 'p'> = PolymorphicProps<T>

export function FieldError<T extends ElementType = 'p'>({
  as,
  className,
  ...props
}: FieldErrorProps<T>) {
  const Tag = as ?? 'p'
  return <Tag role="alert" className={cn('sheerly-field-error', className)} {...props} />
}

export type FieldSeparatorProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * A hairline between field groups. Text children render centered over the
 * hairline; the line is drawn around the content in CSS.
 *
 * @example
 * <FieldSeparator>Or continue with</FieldSeparator>
 */
export function FieldSeparator<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: FieldSeparatorProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-field-separator', className)} {...props} />
}
