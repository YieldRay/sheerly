import type { HTMLAttributes } from 'react'
import { cn } from './utils/cn'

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

export type KbdGroupProps = HTMLAttributes<HTMLElement>

export function KbdGroup({ className, ...props }: KbdGroupProps) {
  return <span className={cn('sheerly-kbd-group', className)} {...props} />
}
