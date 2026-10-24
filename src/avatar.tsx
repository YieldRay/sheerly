import type { ElementType, ImgHTMLAttributes } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type AvatarProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { 'data-size'?: 'sm' | 'default' | 'lg' | 'xl' }
>

/**
 * A circular avatar. The image overlays the initials fallback. Hide or omit
 * an unavailable image to reveal the fallback; image errors are not detected.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`, e.g.
 * `as="a"` for a linkable avatar).
 *
 * @example
 * <Avatar>
 *   <AvatarImage src="/me.jpg" alt="Ada" />
 *   <AvatarFallback>AL</AvatarFallback>
 * </Avatar>
 */
export function Avatar<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: AvatarProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-avatar', className)} {...props} />
}

export interface AvatarImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  alt: string
}

export function AvatarImage(props: AvatarImageProps) {
  return <img {...props} />
}

export type AvatarFallbackProps<T extends ElementType = 'span'> = PolymorphicProps<T>

export function AvatarFallback<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: AvatarFallbackProps<T>) {
  const Tag = as ?? 'span'
  return <Tag className={cn('sheerly-avatar-fallback', className)} {...props} />
}

export type AvatarGroupProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function AvatarGroup<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: AvatarGroupProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-avatar-group', className)} {...props} />
}

export type AvatarBadgeProps<T extends ElementType = 'span'> = PolymorphicProps<T>

/**
 * A status badge pinned to the avatar's bottom-right corner. Nest inside
 * <Avatar>; pass an icon as children (hidden at `data-size="sm"`).
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `span`).
 */
export function AvatarBadge<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: AvatarBadgeProps<T>) {
  const Tag = as ?? 'span'
  return <Tag className={cn('sheerly-avatar-badge', className)} {...props} />
}

export type AvatarGroupCountProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * A "+N" count bubble trailing an <AvatarGroup>; sizes itself off the group's
 * avatars.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 */
export function AvatarGroupCount<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: AvatarGroupCountProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-avatar-group-count', className)} {...props} />
}
