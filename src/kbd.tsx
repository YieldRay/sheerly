import type { ElementType, HTMLAttributes } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type KbdProps = HTMLAttributes<HTMLElement>

/**
 * A keyboard key hint. Wrap several in a <KbdGroup> for combos.
 *
 * @example
 * <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>
 */
export function Kbd({ className, ...props }: KbdProps) {
  return <kbd className={cn('sheerly-kbd', className)} {...props} />
}

export type KbdGroupProps<T extends ElementType = 'span'> = PolymorphicProps<T>

export function KbdGroup<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: KbdGroupProps<T>) {
  const Tag = as ?? 'span'
  return <Tag className={cn('sheerly-kbd-group', className)} {...props} />
}
