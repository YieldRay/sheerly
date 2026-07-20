import type { ChangeEventHandler, LabelHTMLAttributes, ReactNode } from 'react'
import { cn } from './utils/cn'

export interface ToggleProps
  extends Omit<LabelHTMLAttributes<HTMLLabelElement>, 'onChange'> {
  'data-variant'?: 'default' | 'outline'
  'data-size'?: 'sm' | 'default' | 'lg'
  /** Controlled pressed state (drives the nested checkbox). */
  pressed?: boolean
  /** Uncontrolled initial pressed state. */
  defaultPressed?: boolean
  /** Fires with the next pressed state when toggled. */
  onPressedChange?: (pressed: boolean) => void
  disabled?: boolean
  name?: string
  value?: string
  children?: ReactNode
}

/**
 * A two-state toggle button. Works uncontrolled (no JS) or controlled via
 * `pressed` / `onPressedChange`.
 *
 * @example
 * <Toggle defaultPressed data-variant="outline">Bold</Toggle>
 */
export function Toggle({
  className,
  pressed,
  defaultPressed,
  onPressedChange,
  disabled,
  name,
  value,
  children,
  ...props
}: ToggleProps) {
  const onChange: ChangeEventHandler<HTMLInputElement> = (e) =>
    onPressedChange?.(e.target.checked)
  return (
    <label className={cn('sheerly-toggle', className)} {...props}>
      <input
        type="checkbox"
        checked={pressed}
        defaultChecked={defaultPressed}
        onChange={onChange}
        disabled={disabled}
        name={name}
        value={value}
      />
      {children}
    </label>
  )
}
