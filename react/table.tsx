import type { HTMLAttributes, TableHTMLAttributes } from 'react'
import { cn } from './cn'

export type TableContainerProps = HTMLAttributes<HTMLDivElement>

export function TableContainer({ className, ...props }: TableContainerProps) {
  return <div className={cn('sheerly-table-container', className)} {...props} />
}

export type TableProps = TableHTMLAttributes<HTMLTableElement>

export function Table({ className, ...props }: TableProps) {
  return <table className={cn('sheerly-table', className)} {...props} />
}
