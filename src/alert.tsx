import type { HTMLAttributes } from 'react'
import { cn } from './cn'

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  'data-variant'?: 'default' | 'destructive' | 'success' | 'info' | 'warning'
}

export function Alert({ className, role = 'alert', ...props }: AlertProps) {
  return <div role={role} className={cn('sheerly-alert', className)} {...props} />
}

export function AlertTitle({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('sheerly-alert-title', className)} {...props} />
}

export function AlertDescription({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('sheerly-alert-description', className)} {...props} />
}

export function AlertAction({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('sheerly-alert-action', className)} {...props} />
}
