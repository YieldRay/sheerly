import type { TextareaHTMLAttributes } from 'react'
import { cn } from './cn'

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>

export function Textarea({ className, ...props }: TextareaProps) {
  return <textarea className={cn('sheerly-textarea', className)} {...props} />
}
