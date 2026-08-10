import type { ElementType, TableHTMLAttributes } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type TableContainerProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function TableContainer<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: TableContainerProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-table-container', className)} {...props} />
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
