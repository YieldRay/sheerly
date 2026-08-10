import type { ButtonHTMLAttributes, DialogHTMLAttributes, ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export interface SheetProps extends DialogHTMLAttributes<HTMLDialogElement> {
  'data-side'?: 'right' | 'left' | 'top' | 'bottom'
}

/**
 * Native <dialog> that slides in from an edge. Open via invoker command
 * (`command="show-modal"`) or `.showModal()`. Add `closedby="any"` for
 * light-dismiss.
 *
 * @example
 * <button commandfor="s" command="show-modal">Open</button>
 * <Sheet id="s" data-side="right" closedby="any">
 *   <SheetHeader><SheetTitle>Filters</SheetTitle></SheetHeader>
 *   <SheetBody>…</SheetBody>
 * </Sheet>
 */
export function Sheet({ className, ...props }: SheetProps) {
  return <dialog className={cn('sheerly-sheet', className)} {...props} />
}

export type SheetHeaderProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function SheetHeader<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: SheetHeaderProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-sheet-header', className)} {...props} />
}

export type SheetTitleProps<T extends ElementType = 'h3'> = PolymorphicProps<T>

export function SheetTitle<T extends ElementType = 'h3'>({
  as,
  className,
  ...props
}: SheetTitleProps<T>) {
  const Tag = as ?? 'h3'
  return <Tag className={cn('sheerly-sheet-title', className)} {...props} />
}

export type SheetDescriptionProps<T extends ElementType = 'p'> = PolymorphicProps<T>

export function SheetDescription<T extends ElementType = 'p'>({
  as,
  className,
  ...props
}: SheetDescriptionProps<T>) {
  const Tag = as ?? 'p'
  return <Tag className={cn('sheerly-sheet-description', className)} {...props} />
}

export type SheetBodyProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function SheetBody<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: SheetBodyProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-sheet-body', className)} {...props} />
}

export type SheetFooterProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function SheetFooter<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: SheetFooterProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-sheet-footer', className)} {...props} />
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
