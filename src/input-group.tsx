import type {
  ButtonHTMLAttributes,
  ElementType,
  InputHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type InputGroupProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * A group framing a bare input/textarea with addons (text, icons, buttons).
 * The group owns the border and focus ring; the field inside is bare.
 *
 * @example
 * <InputGroup>
 *   <InputGroupInput placeholder="example.com" />
 *   <InputGroupAddon><InputGroupText>https://</InputGroupText></InputGroupAddon>
 *   <InputGroupAddon data-align="inline-end"><InputGroupButton>Go</InputGroupButton></InputGroupAddon>
 * </InputGroup>
 */
export function InputGroup<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: InputGroupProps<T>) {
  const Tag = as ?? 'div'
  return <Tag role="group" className={cn('sheerly-input-group', className)} {...props} />
}

export type InputGroupAddonProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { 'data-align'?: 'inline-start' | 'inline-end' | 'block-start' | 'block-end' }
>

/**
 * An addon segment. Place it after the field in the DOM — `data-align`
 * sets the visual order (default `inline-start`).
 */
export function InputGroupAddon<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: InputGroupAddonProps<T>) {
  const Tag = as ?? 'div'
  return <Tag role="group" className={cn('sheerly-input-group-addon', className)} {...props} />
}

export type InputGroupTextProps<T extends ElementType = 'span'> = PolymorphicProps<T>

/** Muted text inside an addon (e.g. "https://"). */
export function InputGroupText<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: InputGroupTextProps<T>) {
  const Tag = as ?? 'span'
  return <Tag className={cn('sheerly-input-group-text', className)} {...props} />
}

export interface InputGroupButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  'data-variant'?:
    | 'default'
    | 'primary'
    | 'secondary'
    | 'tertiary'
    | 'ghost'
    | 'muted'
    | 'destructive'
    | 'error'
    | 'outline'
    | 'link'
  'data-size'?: 'xs' | 'sm' | 'icon-xs' | 'icon-sm'
}

/** The button's variants at xs/icon-xs scale; defaults to ghost + xs. */
export function InputGroupButton({
  className,
  type = 'button',
  ...props
}: InputGroupButtonProps) {
  return (
    <button type={type} className={cn('sheerly-input-group-button', className)} {...props} />
  )
}

export type InputGroupInputProps = InputHTMLAttributes<HTMLInputElement>

/** The bare single-line field; the group owns its border and focus ring. */
export function InputGroupInput({ className, ...props }: InputGroupInputProps) {
  return <input className={cn('sheerly-input-group-input', className)} {...props} />
}

export type InputGroupTextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>

/** The bare multi-line field; the group owns its border and focus ring. */
export function InputGroupTextarea({ className, ...props }: InputGroupTextareaProps) {
  return <textarea className={cn('sheerly-input-group-textarea', className)} {...props} />
}
