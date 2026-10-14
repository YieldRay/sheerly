import type { ButtonHTMLAttributes, ElementType, LabelHTMLAttributes } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'
import type { PositionArea } from './utils/position-area'
import { useCSSVar } from './utils/cssvar'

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
export type DropdownMenuProps<T extends ElementType = 'span'> = PolymorphicProps<T>

export function DropdownMenu<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: DropdownMenuProps<T>) {
  const Tag = as ?? 'span'
  return <Tag className={cn('sheerly-dropdown-menu', className)} {...props} />
}

/**
 * The floating menu panel. Give it `popover`, an `id` matched by the trigger's
 * `commandfor`, and `role="menu"`. When nested inside a <DropdownMenuSub> it is
 * automatically styled as a submenu panel (no extra attribute needed).
 */
export type DropdownMenuContentProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { '--sheerly-position-area'?: PositionArea }
>

export function DropdownMenuContent<T extends ElementType = 'div'>({
  as,
  className,
  '--sheerly-position-area': positionArea,
  ...props
}: DropdownMenuContentProps<T>) {
  const Tag = as ?? 'div'
  const { ref } = useCSSVar<HTMLDivElement>('--sheerly-position-area', positionArea)
  return <Tag className={cn('sheerly-dropdown-menu-content', className)} ref={ref} {...props} />
}

/** A semantic wrapper for a set of related items/labels. */
export type DropdownMenuGroupProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function DropdownMenuGroup<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: DropdownMenuGroupProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-dropdown-menu-group', className)} {...props} />
}

/** A non-interactive section heading. */
export type DropdownMenuLabelProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { 'data-inset'?: boolean }
>

export function DropdownMenuLabel<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: DropdownMenuLabelProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-dropdown-menu-label', className)} {...props} />
}

/** An interactive menu row. Renders a <button> by default. */
export interface DropdownMenuItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  'data-variant'?: 'destructive'
  'data-inset'?: boolean
}

export function DropdownMenuItem({ className, type = 'button', ...props }: DropdownMenuItemProps) {
  return <button type={type} className={cn('sheerly-dropdown-menu-item', className)} {...props} />
}

/**
 * An interactive menu row rendered as a link.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `a`, e.g.
 * `as={Link}` for a router link).
 */
export type DropdownMenuLinkItemProps<T extends ElementType = 'a'> = PolymorphicProps<
  T,
  {
    'data-variant'?: 'destructive'
    'data-inset'?: boolean
  }
>

export function DropdownMenuLinkItem<T extends ElementType = 'a'>({
  as,
  className,
  ...props
}: DropdownMenuLinkItemProps<T>) {
  const Tag = as ?? 'a'
  return <Tag className={cn('sheerly-dropdown-menu-item', className)} {...props} />
}

/**
 * A checkable menu row that toggles without closing the menu. Renders a
 * <label> (required — it wraps a visually hidden <input type="checkbox"> you
 * pass as a child); the right-side check indicator reflects :checked.
 *
 * @example
 * <DropdownMenuCheckboxItem role="menuitemcheckbox">
 *   <input type="checkbox" defaultChecked /> Mark as Read
 * </DropdownMenuCheckboxItem>
 */
export interface DropdownMenuCheckboxItemProps extends LabelHTMLAttributes<HTMLLabelElement> {}

export function DropdownMenuCheckboxItem({ className, ...props }: DropdownMenuCheckboxItemProps) {
  return (
    <label
      role="menuitemcheckbox"
      className={cn('sheerly-dropdown-menu-checkbox-item', className)}
      {...props}
    />
  )
}

/**
 * An exclusive-choice menu row. Renders a <label> wrapping a visually hidden
 * <input type="radio">; give all radios in the set the same `name`.
 *
 * @example
 * <DropdownMenuRadioItem role="menuitemradio">
 *   <input type="radio" name="label" value="work" /> Work
 * </DropdownMenuRadioItem>
 */
export interface DropdownMenuRadioItemProps extends LabelHTMLAttributes<HTMLLabelElement> {}

export function DropdownMenuRadioItem({ className, ...props }: DropdownMenuRadioItemProps) {
  return (
    <label
      role="menuitemradio"
      className={cn('sheerly-dropdown-menu-radio-item', className)}
      {...props}
    />
  )
}

/** A trailing keyboard-shortcut hint inside an item. */
export type DropdownMenuShortcutProps<T extends ElementType = 'span'> = PolymorphicProps<T>

export function DropdownMenuShortcut<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: DropdownMenuShortcutProps<T>) {
  const Tag = as ?? 'span'
  return <Tag className={cn('sheerly-dropdown-menu-shortcut', className)} {...props} />
}

/** A horizontal divider between item groups. */
export type DropdownMenuSeparatorProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function DropdownMenuSeparator<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: DropdownMenuSeparatorProps<T>) {
  const Tag = as ?? 'div'
  return (
    <Tag
      role="separator"
      className={cn('sheerly-dropdown-menu-separator', className)}
      {...props}
    />
  )
}

/** Submenu wrapper (display: contents). Nest a sub-trigger + a sub-content. */
export type DropdownMenuSubProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function DropdownMenuSub<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: DropdownMenuSubProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-dropdown-menu-sub', className)} {...props} />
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
export function DropdownMenuSubContent<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: DropdownMenuContentProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-dropdown-menu-content', className)} {...props} />
}
