import type { ButtonHTMLAttributes, ElementType, HTMLAttributes } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type TabsProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * A tabbed interface. Compose a <TabsList> of <TabsTrigger>s with matching
 * <TabsContent> panels (hide inactive panels with `hidden`).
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

export interface TabsListProps extends HTMLAttributes<HTMLDivElement> {
  'data-variant'?: 'line'
}

export function TabsList({ className, role = 'tablist', ...props }: TabsListProps) {
  return <div role={role} className={cn('sheerly-tabs-list', className)} {...props} />
}

export interface TabsTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  'data-state'?: 'active'
}

export function TabsTrigger({ className, role = 'tab', ...props }: TabsTriggerProps) {
  return (
    <button role={role} className={cn('sheerly-tabs-trigger', className)} {...props} />
  )
}

export type TabsContentProps = HTMLAttributes<HTMLDivElement>

export function TabsContent({
  className,
  role = 'tabpanel',
  ...props
}: TabsContentProps) {
  return (
    <div role={role} className={cn('sheerly-tabs-content', className)} {...props} />
  )
}
