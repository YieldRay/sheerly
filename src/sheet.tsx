import type { ButtonHTMLAttributes, DialogHTMLAttributes, HTMLAttributes } from 'react'
import { cn } from './cn'

export interface SheetProps extends DialogHTMLAttributes<HTMLDialogElement> {
  'data-side'?: 'right' | 'left' | 'top' | 'bottom'
}

/**
 * Native <dialog> that slides in from an edge. Open via invoker command
 * (`command="show-modal"`) or `.showModal()`. Add `closedby="any"` for
 * light-dismiss.
 */
export function Sheet({ className, ...props }: SheetProps) {
  return <dialog className={cn('sheerly-sheet', className)} {...props} />
}

export function SheetHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('sheerly-sheet-header', className)} {...props} />
}

export function SheetTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn('sheerly-sheet-title', className)} {...props} />
}

export function SheetDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('sheerly-sheet-description', className)} {...props} />
}

export function SheetBody({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('sheerly-sheet-body', className)} {...props} />
}

export function SheetFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('sheerly-sheet-footer', className)} {...props} />
}

export function SheetClose({
  className,
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={cn('sheerly-sheet-close', className)} {...props} />
  )
}
