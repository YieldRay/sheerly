import type { HTMLAttributes, TableHTMLAttributes } from 'react'
import { cn } from './utils/cn'

export type TableContainerProps = HTMLAttributes<HTMLDivElement>

export function TableContainer({ className, ...props }: TableContainerProps) {
  return <div className={cn('sheerly-table-container', className)} {...props} />
}

export type TableProps = TableHTMLAttributes<HTMLTableElement>

/**
 * A data table. Use semantic HTML inside (no classes on inner elements); wrap
 * in a <TableContainer> for horizontal overflow scroll.
 *
 * @example
 * <Table>
 *   <thead><tr><th>Name</th></tr></thead>
 *   <tbody><tr><td>Ada</td></tr></tbody>
 * </Table>
 */
export function Table({ className, ...props }: TableProps) {
  return <table className={cn('sheerly-table', className)} {...props} />
}
