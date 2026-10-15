import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type ItemProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  {
    'data-variant'?: 'default' | 'outline' | 'muted'
    'data-size'?: 'default' | 'sm' | 'xs'
  }
>

/**
 * A versatile row for media, title, description and actions.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`, e.g.
 * `as="a"` for a whole-row link).
 *
 * @example
 * <Item as="a" href="#" data-variant="outline">
 *   <ItemMedia data-variant="icon"><Icon /></ItemMedia>
 *   <ItemContent>
 *     <ItemTitle>Title</ItemTitle>
 *     <ItemDescription>Description</ItemDescription>
 *   </ItemContent>
 *   <ItemActions><Button>Action</Button></ItemActions>
 * </Item>
 */
export function Item<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: ItemProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-item', className)} {...props} />
}

export type ItemMediaProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { 'data-variant'?: 'default' | 'icon' | 'image' }
>

/**
 * Media leading the row: icon, image, or any content (e.g. an Avatar).
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 */
export function ItemMedia<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: ItemMediaProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-item-media', className)} {...props} />
}

export type ItemContentProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * The title + description column.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 */
export function ItemContent<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: ItemContentProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-item-content', className)} {...props} />
}

export type ItemTitleProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * The row title.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 */
export function ItemTitle<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: ItemTitleProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-item-title', className)} {...props} />
}

export type ItemDescriptionProps<T extends ElementType = 'p'> = PolymorphicProps<T>

/**
 * The row description.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `p`).
 */
export function ItemDescription<T extends ElementType = 'p'>({
  as,
  className,
  ...props
}: ItemDescriptionProps<T>) {
  const Tag = as ?? 'p'
  return <Tag className={cn('sheerly-item-description', className)} {...props} />
}

export type ItemActionsProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * Trailing controls.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 */
export function ItemActions<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: ItemActionsProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-item-actions', className)} {...props} />
}

export type ItemHeaderProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * A full-width row above the main content line.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 */
export function ItemHeader<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: ItemHeaderProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-item-header', className)} {...props} />
}

export type ItemFooterProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * A full-width row below the main content line.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 */
export function ItemFooter<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: ItemFooterProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-item-footer', className)} {...props} />
}

export type ItemGroupProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * A vertical stack of items. For list semantics render `as="ul"` with
 * `as="li"` items.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 */
export function ItemGroup<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: ItemGroupProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-item-group', className)} {...props} />
}

export type ItemSeparatorProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * A divider between grouped items.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`, e.g.
 * `as="hr"`).
 */
export function ItemSeparator<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: ItemSeparatorProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-item-separator', className)} {...props} />
}
