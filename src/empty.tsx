import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type EmptyProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { 'data-variant'?: 'outline' }
>

/**
 * An empty-state block. Compose with the sub-parts below.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 *
 * @example
 * <Empty data-variant="outline">
 *   <EmptyHeader>
 *     <EmptyMedia data-variant="icon"><FolderIcon /></EmptyMedia>
 *     <EmptyTitle>No projects yet</EmptyTitle>
 *     <EmptyDescription>Get started by creating one.</EmptyDescription>
 *   </EmptyHeader>
 *   <EmptyContent>
 *     <Button>Create Project</Button>
 *   </EmptyContent>
 * </Empty>
 */
export function Empty<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: EmptyProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-empty', className)} {...props} />
}

export type EmptyHeaderProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function EmptyHeader<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: EmptyHeaderProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-empty-header', className)} {...props} />
}

export type EmptyMediaProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { 'data-variant'?: 'icon' }
>

export function EmptyMedia<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: EmptyMediaProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-empty-media', className)} {...props} />
}

export type EmptyTitleProps<T extends ElementType = 'h3'> = PolymorphicProps<T>

export function EmptyTitle<T extends ElementType = 'h3'>({
  as,
  className,
  ...props
}: EmptyTitleProps<T>) {
  const Tag = as ?? 'h3'
  return <Tag className={cn('sheerly-empty-title', className)} {...props} />
}

export type EmptyDescriptionProps<T extends ElementType = 'p'> = PolymorphicProps<T>

export function EmptyDescription<T extends ElementType = 'p'>({
  as,
  className,
  ...props
}: EmptyDescriptionProps<T>) {
  const Tag = as ?? 'p'
  return <Tag className={cn('sheerly-empty-description', className)} {...props} />
}

export type EmptyContentProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function EmptyContent<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: EmptyContentProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-empty-content', className)} {...props} />
}
