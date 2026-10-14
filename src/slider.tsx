import type { InputHTMLAttributes } from 'react'
import { cn } from './utils/cn'

export type SliderProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  'data-orientation'?: 'horizontal' | 'vertical'
}

/**
 * A range `<input>`. Set `min` / `max` / `step` / `value`. Pass
 * `data-orientation="vertical"` for a vertical slider (min at the bottom; set
 * your own height).
 *
 * @example
 * <Slider min={0} max={100} defaultValue={50} />
 */
export function Slider({ className, ...props }: SliderProps) {
  return <input type="range" className={cn('sheerly-slider', className)} {...props} />
}
