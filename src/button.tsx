import type { ButtonHTMLAttributes } from 'react'
import { cn } from './utils/cn'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  'data-variant'?:
    | 'default'
    | 'primary'
    | 'secondary'
    | 'tertiary'
    | 'ghost'
    | 'muted'
    | 'destructive'
    | 'error'
    | 'outline'
    | 'link'
  'data-size'?:
    | 'xs'
    | 'sm'
    | 'default'
    | 'lg'
    | 'icon'
    | 'icon-xs'
    | 'icon-sm'
    | 'icon-lg'
  'data-rounded'?: 'full'
}

/**
 * A button. Defaults to the primary variant; set `data-variant` / `data-size`
 * to change it.
 *
 * @example
 * <Button data-variant="secondary">Save</Button>
 */
export function Button({ className, ...props }: ButtonProps) {
  return <button className={cn('sheerly-button', className)} {...props} />
}
