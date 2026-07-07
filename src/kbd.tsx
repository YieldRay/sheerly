import type { HTMLAttributes } from 'react'
import { cn } from './cn'

export type KbdProps = HTMLAttributes<HTMLElement>

export function Kbd({ className, ...props }: KbdProps) {
  return <kbd className={cn('sheerly-kbd', className)} {...props} />
}

export type KbdGroupProps = HTMLAttributes<HTMLElement>

export function KbdGroup({ className, ...props }: KbdGroupProps) {
  return <span className={cn('sheerly-kbd-group', className)} {...props} />
}
