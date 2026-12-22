import type {
  ButtonHTMLAttributes,
  ElementType,
  InputHTMLAttributes,
  LabelHTMLAttributes,
} from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type SidebarWrapperProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * The flex shell: collapse toggle input + Sidebar + SidebarInset.
 *
 * @example
 * <SidebarWrapper>
 *   <SidebarToggleState id="sb" />
 *   <Sidebar>…</Sidebar>
 *   <SidebarInset><SidebarTrigger htmlFor="sb" />…</SidebarInset>
 * </SidebarWrapper>
 *
 * Collapsed rail tooltips open inline-end; set --sheerly-side-offset on the
 * wrapper to change their gap (default calc(var(--sheerly-spacing) * 1.5)):
 *   style={{ '--sheerly-side-offset': '0.25rem' } as React.CSSProperties}
 */
export function SidebarWrapper<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: SidebarWrapperProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-sidebar-wrapper', className)} {...props} />
}

export type SidebarToggleStateProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

/**
 * The hidden checkbox holding the collapse state. Must be a direct child of
 * SidebarWrapper; while it is checked the panel collapses to the icon rail.
 * Toggle it from anywhere with a SidebarTrigger whose `htmlFor` matches.
 */
export function SidebarToggleState({ className, ...props }: SidebarToggleStateProps) {
  return (
    <input
      type="checkbox"
      className={cn('sheerly-sidebar-toggle-state', className)}
      {...props}
    />
  )
}

export type SidebarProps<T extends ElementType = 'aside'> = PolymorphicProps<
  T,
  { 'data-side'?: 'left' | 'right' }
>

/**
 * The nav panel. Polymorphic (defaults to the `aside` landmark); sticky and
 * viewport-height inside SidebarWrapper — override inline when embedding in a
 * fixed-height box.
 */
export function Sidebar<T extends ElementType = 'aside'>({
  as,
  className,
  ...props
}: SidebarProps<T>) {
  const Tag = as ?? 'aside'
  return <Tag className={cn('sheerly-sidebar', className)} {...props} />
}

export type SidebarInsetProps<T extends ElementType = 'main'> = PolymorphicProps<T>

/** The main content area next to the panel. */
export function SidebarInset<T extends ElementType = 'main'>({
  as,
  className,
  ...props
}: SidebarInsetProps<T>) {
  const Tag = as ?? 'main'
  return <Tag className={cn('sheerly-sidebar-inset', className)} {...props} />
}

export interface SidebarTriggerProps extends LabelHTMLAttributes<HTMLLabelElement> {}

/**
 * Collapse toggle. Renders a real <label> — required, since label activation
 * is what toggles the hidden SidebarToggleState checkbox without JS. Empty
 * renders the embedded panel-left glyph.
 */
export function SidebarTrigger({ className, ...props }: SidebarTriggerProps) {
  return <label className={cn('sheerly-sidebar-trigger', className)} {...props} />
}

export type SidebarHeaderProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function SidebarHeader<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: SidebarHeaderProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-sidebar-header', className)} {...props} />
}

export type SidebarContentProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/** The scrollable region between header and footer; holds the groups. */
export function SidebarContent<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: SidebarContentProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-sidebar-content', className)} {...props} />
}

export type SidebarFooterProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function SidebarFooter<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: SidebarFooterProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-sidebar-footer', className)} {...props} />
}

export type SidebarSeparatorProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function SidebarSeparator<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: SidebarSeparatorProps<T>) {
  const Tag = as ?? 'div'
  return (
    <Tag
      role="separator"
      className={cn('sheerly-sidebar-separator', className)}
      {...props}
    />
  )
}

export type SidebarGroupProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function SidebarGroup<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: SidebarGroupProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-sidebar-group', className)} {...props} />
}

export type SidebarGroupLabelProps<T extends ElementType = 'p'> = PolymorphicProps<T>

export function SidebarGroupLabel<T extends ElementType = 'p'>({
  as,
  className,
  ...props
}: SidebarGroupLabelProps<T>) {
  const Tag = as ?? 'p'
  return <Tag className={cn('sheerly-sidebar-group-label', className)} {...props} />
}

export interface SidebarGroupActionProps extends ButtonHTMLAttributes<HTMLButtonElement> {}

/** Corner action on a group (e.g. "add"). Empty renders an embedded plus. */
export function SidebarGroupAction({
  className,
  type = 'button',
  ...props
}: SidebarGroupActionProps) {
  return (
    <button type={type} className={cn('sheerly-sidebar-group-action', className)} {...props} />
  )
}

export type SidebarGroupContentProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function SidebarGroupContent<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: SidebarGroupContentProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-sidebar-group-content', className)} {...props} />
}

export type SidebarMenuProps<T extends ElementType = 'ul'> = PolymorphicProps<T>

export function SidebarMenu<T extends ElementType = 'ul'>({
  as,
  className,
  ...props
}: SidebarMenuProps<T>) {
  const Tag = as ?? 'ul'
  return <Tag className={cn('sheerly-sidebar-menu', className)} {...props} />
}

export type SidebarMenuItemProps<T extends ElementType = 'li'> = PolymorphicProps<T>

export function SidebarMenuItem<T extends ElementType = 'li'>({
  as,
  className,
  ...props
}: SidebarMenuItemProps<T>) {
  const Tag = as ?? 'li'
  return <Tag className={cn('sheerly-sidebar-menu-item', className)} {...props} />
}

export type SidebarMenuButtonProps<T extends ElementType = 'a'> = PolymorphicProps<
  T,
  {
    'data-size'?: 'sm' | 'lg'
    'data-variant'?: 'outline'
    'data-active'?: boolean
  }
>

/**
 * A menu row. Polymorphic, defaulting to `a` (it is usually a link; pass
 * `as="button"` for actions). Mark the current page with
 * `aria-current="page"` (or `data-active`).
 *
 * @example
 * <SidebarMenuButton href="/playground" aria-current="page">
 *   <PlayIcon /><span>Playground</span>
 * </SidebarMenuButton>
 */
export function SidebarMenuButton<T extends ElementType = 'a'>({
  as,
  className,
  ...props
}: SidebarMenuButtonProps<T>) {
  const Tag = as ?? 'a'
  return <Tag className={cn('sheerly-sidebar-menu-button', className)} {...props} />
}

export interface SidebarMenuActionProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  'data-show-on-hover'?: boolean
}

/**
 * Per-row action pinned to the trailing edge of the menu item (often a
 * dropdown invoker). Renders a real <button>. Empty renders an embedded
 * ellipsis; `data-show-on-hover` reveals it on row hover/focus only.
 */
export function SidebarMenuAction({
  className,
  type = 'button',
  ...props
}: SidebarMenuActionProps) {
  return (
    <button type={type} className={cn('sheerly-sidebar-menu-action', className)} {...props} />
  )
}

export type SidebarMenuBadgeProps<T extends ElementType = 'span'> = PolymorphicProps<T>

/** A count/label chip pinned to the trailing edge of the menu item. */
export function SidebarMenuBadge<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: SidebarMenuBadgeProps<T>) {
  const Tag = as ?? 'span'
  return <Tag className={cn('sheerly-sidebar-menu-badge', className)} {...props} />
}

export type SidebarMenuSubProps<T extends ElementType = 'ul'> = PolymorphicProps<T>

export function SidebarMenuSub<T extends ElementType = 'ul'>({
  as,
  className,
  ...props
}: SidebarMenuSubProps<T>) {
  const Tag = as ?? 'ul'
  return <Tag className={cn('sheerly-sidebar-menu-sub', className)} {...props} />
}

export type SidebarMenuSubItemProps<T extends ElementType = 'li'> = PolymorphicProps<T>

export function SidebarMenuSubItem<T extends ElementType = 'li'>({
  as,
  className,
  ...props
}: SidebarMenuSubItemProps<T>) {
  const Tag = as ?? 'li'
  return <Tag className={cn('sheerly-sidebar-menu-sub-item', className)} {...props} />
}

export type SidebarMenuSubButtonProps<T extends ElementType = 'a'> = PolymorphicProps<
  T,
  {
    'data-size'?: 'sm' | 'md'
    'data-active'?: boolean
  }
>

export function SidebarMenuSubButton<T extends ElementType = 'a'>({
  as,
  className,
  ...props
}: SidebarMenuSubButtonProps<T>) {
  const Tag = as ?? 'a'
  return <Tag className={cn('sheerly-sidebar-menu-sub-button', className)} {...props} />
}
