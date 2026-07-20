import type { TextareaHTMLAttributes } from 'react'
import { cn } from './utils/cn'

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>

/**
 * A multiline text field. Auto-grows with content (`field-sizing: content`).
 *
 * @example
 * <Textarea placeholder="Type your message…" />
 */
export function Textarea({ className, ...props }: TextareaProps) {
  return <textarea className={cn('sheerly-textarea', className)} {...props} />
}
