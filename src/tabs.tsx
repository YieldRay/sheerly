import type { ButtonHTMLAttributes, HTMLAttributes } from 'react'
import { cn } from './cn'

export type TabsProps = HTMLAttributes<HTMLDivElement>

export function Tabs({ className, ...props }: TabsProps) {
  return <div className={cn('sheerly-tabs', className)} {...props} />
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
