import type { ButtonHTMLAttributes, DialogHTMLAttributes, ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export interface AlertDialogProps extends DialogHTMLAttributes<HTMLDialogElement> {
  'data-size'?: 'default' | 'sm'
}

/**
 * Native <dialog> for confirmations that must not be light-dismissed:
 * `closedby="none"` (the default) blocks Esc and backdrop-click close. Open
 * via invoker command (`command="show-modal"`); close only via
 * AlertDialogAction / AlertDialogCancel (`command="close"`).
 *
 * @example
 * <button commandfor="ad" command="show-modal">Delete account</button>
 * <AlertDialog id="ad">
 *   <AlertDialogHeader>
 *     <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
 *     <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
 *   </AlertDialogHeader>
 *   <AlertDialogFooter>
 *     <AlertDialogCancel commandfor="ad" command="close">Cancel</AlertDialogCancel>
 *     <AlertDialogAction commandfor="ad" command="close" data-variant="destructive">Delete</AlertDialogAction>
 *   </AlertDialogFooter>
 * </AlertDialog>
 */
export function AlertDialog({ className, ...props }: AlertDialogProps) {
  return <dialog closedby="none" className={cn('sheerly-alert-dialog', className)} {...props} />
}

export type AlertDialogHeaderProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function AlertDialogHeader<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: AlertDialogHeaderProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-alert-dialog-header', className)} {...props} />
}

export type AlertDialogTitleProps<T extends ElementType = 'h3'> = PolymorphicProps<T>

export function AlertDialogTitle<T extends ElementType = 'h3'>({
  as,
  className,
  ...props
}: AlertDialogTitleProps<T>) {
  const Tag = as ?? 'h3'
  return <Tag className={cn('sheerly-alert-dialog-title', className)} {...props} />
}

export type AlertDialogDescriptionProps<T extends ElementType = 'p'> = PolymorphicProps<T>

export function AlertDialogDescription<T extends ElementType = 'p'>({
  as,
  className,
  ...props
}: AlertDialogDescriptionProps<T>) {
  const Tag = as ?? 'p'
  return <Tag className={cn('sheerly-alert-dialog-description', className)} {...props} />
}

export type AlertDialogFooterProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function AlertDialogFooter<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: AlertDialogFooterProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-alert-dialog-footer', className)} {...props} />
}

export interface AlertDialogActionProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  'data-variant'?: 'default' | 'destructive'
}

/** Closes the dialog; pair `commandfor` with the dialog's id. */
export function AlertDialogAction({
  className,
  type = 'button',
  ...props
}: AlertDialogActionProps) {
  return (
    <button
      type={type}
      className={cn('sheerly-button sheerly-alert-dialog-action', className)}
      {...props}
    />
  )
}

/** Closes the dialog without confirming; always the outline button. */
export function AlertDialogCancel({
  className,
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cn('sheerly-button sheerly-alert-dialog-cancel', className)}
      data-variant="outline"
      {...props}
    />
  )
}
