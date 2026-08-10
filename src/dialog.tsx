import type { ButtonHTMLAttributes, DialogHTMLAttributes, ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

/**
 * Native <dialog>. Open via invoker command (`command="show-modal"`) or
 * `.showModal()`. Add `closedby="any"` for light-dismiss.
 *
 * @example
 * <button commandfor="d" command="show-modal">Open</button>
 * <Dialog id="d" closedby="any">
 *   <DialogHeader><DialogTitle>Confirm</DialogTitle></DialogHeader>
 *   <DialogFooter><DialogClose command="close" commandfor="d">Cancel</DialogClose></DialogFooter>
 * </Dialog>
 */
export function Dialog({ className, ...props }: DialogHTMLAttributes<HTMLDialogElement>) {
  return <dialog className={cn('sheerly-dialog', className)} {...props} />
}

export type DialogHeaderProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function DialogHeader<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: DialogHeaderProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-dialog-header', className)} {...props} />
}

export type DialogTitleProps<T extends ElementType = 'h3'> = PolymorphicProps<T>

export function DialogTitle<T extends ElementType = 'h3'>({
  as,
  className,
  ...props
}: DialogTitleProps<T>) {
  const Tag = as ?? 'h3'
  return <Tag className={cn('sheerly-dialog-title', className)} {...props} />
}

export type DialogDescriptionProps<T extends ElementType = 'p'> = PolymorphicProps<T>

export function DialogDescription<T extends ElementType = 'p'>({
  as,
  className,
  ...props
}: DialogDescriptionProps<T>) {
  const Tag = as ?? 'p'
  return <Tag className={cn('sheerly-dialog-description', className)} {...props} />
}

export type DialogBodyProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function DialogBody<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: DialogBodyProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-dialog-body', className)} {...props} />
}

export type DialogFooterProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { 'data-direction'?: 'column' }
>

export function DialogFooter<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: DialogFooterProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-dialog-footer', className)} {...props} />
}

export function DialogClose({
  className,
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={cn('sheerly-dialog-close', className)} {...props} />
  )
}
