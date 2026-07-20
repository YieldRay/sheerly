import type { HTMLAttributes, InputHTMLAttributes } from 'react'
import { cn } from './utils/cn'

export type RadioGroupProps = HTMLAttributes<HTMLDivElement>

export function RadioGroup({ className, ...props }: RadioGroupProps) {
  return <div className={cn('sheerly-radio-group', className)} {...props} />
}

export type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

/**
 * A radio `<input>`. Share a `name` and wrap options in a <RadioGroup>.
 *
 * @example
 * <RadioGroup>
 *   <Label><Radio name="plan" value="free" defaultChecked /> Free</Label>
 *   <Label><Radio name="plan" value="pro" /> Pro</Label>
 * </RadioGroup>
 */
export function Radio({ className, ...props }: RadioProps) {
  return <input type="radio" className={cn('sheerly-radio', className)} {...props} />
}
