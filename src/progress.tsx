import type { ElementType, LabelHTMLAttributes, ProgressHTMLAttributes } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export interface ProgressProps extends ProgressHTMLAttributes<HTMLProgressElement> {
  'data-variant'?:
    | 'default'
    | 'blue'
    | 'green'
    | 'success'
    | 'red'
    | 'error'
    | 'amber'
    | 'warning'
  'data-size'?: 'sm' | 'default' | 'lg'
}

/**
 * A determinate progress bar. Set `value` (and `max`, default 1).
 *
 * @example
 * <Progress value={60} max={100} data-variant="success" />
 */
export function Progress({ className, ...props }: ProgressProps) {
  return <progress className={cn('sheerly-progress', className)} {...props} />
}

export type ProgressGroupProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/**
 * Lays out a label and/or value readout with the bar; the bar wraps to its
 * own row.
 *
 * @example
 * <ProgressGroup>
 *   <ProgressLabel htmlFor="upload">Uploading</ProgressLabel>
 *   <ProgressValue>60%</ProgressValue>
 *   <Progress id="upload" value={60} max={100} />
 * </ProgressGroup>
 */
export function ProgressGroup<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: ProgressGroupProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-progress-group', className)} {...props} />
}

export interface ProgressLabelProps extends LabelHTMLAttributes<HTMLLabelElement> {}

/** The label line of a ProgressGroup. */
export function ProgressLabel({ className, ...props }: ProgressLabelProps) {
  return <label className={cn('sheerly-progress-label', className)} {...props} />
}

export type ProgressValueProps<T extends ElementType = 'span'> = PolymorphicProps<T>

/** The value readout at the group's trailing edge (tabular numerals). */
export function ProgressValue<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: ProgressValueProps<T>) {
  const Tag = as ?? 'span'
  return <Tag className={cn('sheerly-progress-value', className)} {...props} />
}
