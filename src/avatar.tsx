import type { ElementType, HTMLAttributes, ImgHTMLAttributes } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type AvatarProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { 'data-size'?: 'sm' | 'default' | 'lg' | 'xl' }
>

/**
 * A circular avatar. Nest an <AvatarImage> with an <AvatarFallback> for initials.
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

export type AvatarFallbackProps = HTMLAttributes<HTMLSpanElement>

export function AvatarFallback({ className, ...props }: AvatarFallbackProps) {
  return <span className={cn('sheerly-avatar-fallback', className)} {...props} />
}

export type AvatarGroupProps = HTMLAttributes<HTMLDivElement>

export function AvatarGroup({ className, ...props }: AvatarGroupProps) {
  return <div className={cn('sheerly-avatar-group', className)} {...props} />
}
