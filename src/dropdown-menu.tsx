import type { AnchorHTMLAttributes, ButtonHTMLAttributes, HTMLAttributes } from 'react'
import { cn } from './utils/cn'

/**
 * Wrapper carrying the anchor. Nest the trigger button + content inside.
 *
 * @example
 * <DropdownMenu>
 *   <Button commandfor="m" command="toggle-popover">Open</Button>
 *   <DropdownMenuContent id="m" popover role="menu">
 *     <DropdownMenuItem>Profile</DropdownMenuItem>
 *     <DropdownMenuItem data-variant="destructive">Sign out</DropdownMenuItem>
 *   </DropdownMenuContent>
 * </DropdownMenu>
 */
export function DropdownMenu({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn('sheerly-dropdown-menu', className)} {...props} />
}

/**
 * The floating menu panel. Give it `popover`, an `id` matched by the trigger's
 * `commandfor`, and `role="menu"`. When nested inside a <DropdownMenuSub> it is
 * automatically styled as a submenu panel (no extra attribute needed).
 */
export type DropdownMenuContentProps = HTMLAttributes<HTMLDivElement>

export function DropdownMenuContent({ className, ...props }: DropdownMenuContentProps) {
  return <div className={cn('sheerly-dropdown-menu-content', className)} {...props} />
}

/** A semantic wrapper for a set of related items/labels. */
export function DropdownMenuGroup({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('sheerly-dropdown-menu-group', className)} {...props} />
}

/** A non-interactive section heading. */
export interface DropdownMenuLabelProps extends HTMLAttributes<HTMLDivElement> {
  'data-inset'?: boolean
}

export function DropdownMenuLabel({ className, ...props }: DropdownMenuLabelProps) {
  return <div className={cn('sheerly-dropdown-menu-label', className)} {...props} />
}

/** An interactive menu row. Renders a <button> by default. */
export interface DropdownMenuItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  'data-variant'?: 'destructive'
  'data-inset'?: boolean
}

export function DropdownMenuItem({ className, type = 'button', ...props }: DropdownMenuItemProps) {
  return <button type={type} className={cn('sheerly-dropdown-menu-item', className)} {...props} />
}

/** An interactive menu row rendered as a link (<a>). */
export interface DropdownMenuLinkItemProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  'data-variant'?: 'destructive'
  'data-inset'?: boolean
}

export function DropdownMenuLinkItem({ className, ...props }: DropdownMenuLinkItemProps) {
  return <a className={cn('sheerly-dropdown-menu-item', className)} {...props} />
}

/** A trailing keyboard-shortcut hint inside an item. */
export function DropdownMenuShortcut({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn('sheerly-dropdown-menu-shortcut', className)} {...props} />
}

/** A horizontal divider between item groups. */
export function DropdownMenuSeparator({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div role="separator" className={cn('sheerly-dropdown-menu-separator', className)} {...props} />
}

/** Submenu wrapper (display: contents). Nest a sub-trigger + a sub-content. */
export function DropdownMenuSub({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('sheerly-dropdown-menu-sub', className)} {...props} />
}

/**
 * Opens a submenu. Use `popoverTarget` (+ `popoverTargetAction="toggle"`)
 * pointing at the sub-content id — NOT command/commandfor, which would
 * light-dismiss the parent menu when the submenu opens.
 */
export interface DropdownMenuSubTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  'data-inset'?: boolean
}

export function DropdownMenuSubTrigger({ className, type = 'button', ...props }: DropdownMenuSubTriggerProps) {
  return <button type={type} className={cn('sheerly-dropdown-menu-sub-trigger', className)} {...props} />
}

/**
 * The submenu panel. It's a DropdownMenuContent nested inside a DropdownMenuSub;
 * the child-combinator CSS picks it up as a submenu — no extra attribute needed.
 */
export function DropdownMenuSubContent({ className, ...props }: DropdownMenuContentProps) {
  return <div className={cn('sheerly-dropdown-menu-content', className)} {...props} />
}
