import type { ButtonHTMLAttributes, DialogHTMLAttributes, HTMLAttributes } from 'react'
import { cn } from './utils/cn'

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

export function DialogHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('sheerly-dialog-header', className)} {...props} />
}

export function DialogTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn('sheerly-dialog-title', className)} {...props} />
}

export function DialogDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('sheerly-dialog-description', className)} {...props} />
}

export function DialogBody({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('sheerly-dialog-body', className)} {...props} />
}

export interface DialogFooterProps extends HTMLAttributes<HTMLDivElement> {
  'data-direction'?: 'column'
}

export function DialogFooter({ className, ...props }: DialogFooterProps) {
  return <div className={cn('sheerly-dialog-footer', className)} {...props} />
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
