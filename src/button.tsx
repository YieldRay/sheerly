import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type ButtonProps<T extends ElementType = 'button'> = PolymorphicProps<
  T,
  {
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
>

/**
 * A button. Defaults to the primary variant; set `data-variant` / `data-size`
 * to change it.
 *
 * @example
 * <Button data-variant="secondary">Save</Button>
 * <Button as="a" role="button" href="/settings">Settings</Button>
 */
export function Button<T extends ElementType = 'button'>({
  as,
  className,
  ...props
}: ButtonProps<T>) {
  const Tag = as ?? 'button'
  return <Tag className={cn('sheerly-button', className)} {...props} />
}
