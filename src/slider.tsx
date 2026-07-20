import type { InputHTMLAttributes } from 'react'
import { cn } from './utils/cn'

export type SliderProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

/**
 * A range `<input>`. Set `min` / `max` / `step` / `value`.
 *
 * @example
 * <Slider min={0} max={100} defaultValue={50} />
 */
export function Slider({ className, ...props }: SliderProps) {
  return <input type="range" className={cn('sheerly-slider', className)} {...props} />
}
