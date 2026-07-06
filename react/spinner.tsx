import type { SVGProps } from 'react'
import { cn } from './cn'

export interface SpinnerProps extends SVGProps<SVGSVGElement> {
  'data-size'?: 'sm' | 'default' | 'md' | 'lg'
}

export function Spinner({ className, ...props }: SpinnerProps) {
  return (
    <svg
      className={cn('sheerly-spinner', className)}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  )
}
