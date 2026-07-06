import type { HTMLAttributes } from 'react'
import { cn } from './cn'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  'data-size'?: 'default' | 'sm'
}

export function Card({ className, ...props }: CardProps) {
  return <div className={cn('sheerly-card', className)} {...props} />
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('sheerly-card-header', className)} {...props} />
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn('sheerly-card-title', className)} {...props} />
}

export function CardDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('sheerly-card-description', className)} {...props} />
}

export function CardAction({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('sheerly-card-action', className)} {...props} />
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('sheerly-card-content', className)} {...props} />
}

export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  'data-direction'?: 'column'
}

export function CardFooter({ className, ...props }: CardFooterProps) {
  return <div className={cn('sheerly-card-footer', className)} {...props} />
}
