import type { ElementType, InputHTMLAttributes } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type RadioGroupProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function RadioGroup<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: RadioGroupProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-radio-group', className)} {...props} />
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
