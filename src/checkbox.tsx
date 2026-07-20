import type { InputHTMLAttributes } from 'react'
import { cn } from './utils/cn'

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

/**
 * A checkbox `<input>`. Pair with a <Label> for a clickable target.
 *
 * @example
 * <Checkbox id="terms" defaultChecked />
 */
export function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <input type="checkbox" className={cn('sheerly-checkbox', className)} {...props} />
  )
}
