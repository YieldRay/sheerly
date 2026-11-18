import type { ElementType } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type TabsProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  { 'data-orientation'?: 'horizontal' | 'vertical' }
>

/**
 * A tabbed interface. Compose a <TabsList> of <TabsTrigger>s with matching
 * <TabsContent> panels (hide inactive panels with `hidden`). Pass
 * `data-orientation="vertical"` to place the list beside the panels.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 *
 * @example
 * <Tabs>
 *   <TabsList>
 *     <TabsTrigger aria-selected>Account</TabsTrigger>
 *     <TabsTrigger>Password</TabsTrigger>
 *   </TabsList>
 *   <TabsContent>…</TabsContent>
 *   <TabsContent hidden>…</TabsContent>
 * </Tabs>
 */
export function Tabs<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: TabsProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-tabs', className)} {...props} />
}

export type TabsListProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  {
    'data-variant'?: 'line'
    'data-affordance'?: 'fade' | 'none'
    'data-button-visibility'?: 'auto' | 'always'
    'data-orientation'?: 'horizontal' | 'vertical'
  }
>

/**
 * The tab bar. It composes the Scroller: triggers stay on one line and, when
 * the row overflows, the browser generates prev/next chevrons that page
 * through the row and settle on tab edges (mandatory snapping) — auto-hidden
 * at the ends, always shown on touch, hover-revealed otherwise; arrow keys
 * still move tab-by-tab (block-axis arrows once `data-orientation="vertical"`),
 * and `data-button-visibility="always"` forces the chevrons on. Pass
 * `data-affordance="fade"` for gradient edge fades instead of chevrons (keeps
 * the tablist tab-only) or `"none"` for plain scrolling. For vertical tabs,
 * pass `data-orientation="vertical"` here as well as on <Tabs> — the list
 * switches to the block axis (up/down chevrons) and scrolls once you cap its
 * height. The chevrons float outside the list: reserve block room around
 * vertical lists, and inside a scrolling pane add `contain: paint` so they
 * clip to it.
 *
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 */
export function TabsList<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: TabsListProps<T>) {
  const Tag = as ?? 'div'
  const vertical = props['data-orientation'] === 'vertical'
  return (
    <Tag
      role="tablist"
      focusgroup={vertical ? 'tablist block nomemory' : 'tablist nomemory'}
      className={cn('sheerly-tabs-list', 'sheerly-scroller', className)}
      {...props}
    />
  )
}

export type TabsTriggerProps<T extends ElementType = 'button'> = PolymorphicProps<
  T,
  { 'data-state'?: 'active' }
>

/**
 * Polymorphic: pass `as` to change the rendered tag (defaults to `button`).
 */
export function TabsTrigger<T extends ElementType = 'button'>({
  as,
  className,
  ...props
}: TabsTriggerProps<T>) {
  const Tag = as ?? 'button'
  return <Tag role="tab" className={cn('sheerly-tabs-trigger', className)} {...props} />
}

export type TabsContentProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * Polymorphic: pass `as` to change the rendered tag (defaults to `div`).
 */
export function TabsContent<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: TabsContentProps<T>) {
  const Tag = as ?? 'div'
  return <Tag role="tabpanel" className={cn('sheerly-tabs-content', className)} {...props} />
}