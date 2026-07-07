import type { InputHTMLAttributes } from 'react'
import { cn } from './cn'

export type SliderProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

export function Slider({ className, ...props }: SliderProps) {
  return <input type="range" className={cn('sheerly-slider', className)} {...props} />
}
