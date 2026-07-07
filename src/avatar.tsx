import type { HTMLAttributes, ImgHTMLAttributes } from 'react'
import { cn } from './cn'

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  'data-size'?: 'sm' | 'default' | 'lg' | 'xl'
}

export function Avatar({ className, ...props }: AvatarProps) {
  return <div className={cn('sheerly-avatar', className)} {...props} />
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
