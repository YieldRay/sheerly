import type { SelectHTMLAttributes } from 'react'
import { cn } from './utils/cn'

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  'data-size'?: 'sm' | 'default' | 'lg'
  'data-placeholder'?: boolean
}

/**
 * Uses the customizable-select API. Requires
 * `<button><selectedcontent></selectedcontent></button>` as the first child,
 * which this wrapper injects before the consumer's <option>s.
 *
 * @example
 * <Select defaultValue="apple">
 *   <option value="apple">Apple</option>
 *   <option value="banana">Banana</option>
 * </Select>
 */
export function Select({ className, children, ...props }: SelectProps) {
  return (
    <select className={cn('sheerly-select', className)} {...props}>
      <button>
        <selectedcontent />
      </button>
      {children}
    </select>
  )
}
