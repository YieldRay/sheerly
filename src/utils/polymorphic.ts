import type { ComponentPropsWithoutRef, ElementType } from 'react'

/**
 * Props for a polymorphic component: an optional `as` that swaps the rendered
 * element, with the remaining props inferred from that element (so `href` is
 * valid & checked when `as="a"`, etc.).
 *
 * `Extra` merges component-specific props (e.g. typed `data-*` unions) on top.
 *
 * No hooks, no `forwardRef` — matches Sheerly's thin, hookless wrapper style.
 */
export type PolymorphicProps<
  T extends ElementType,
  Extra = object,
> = {
  /** The element or component to render. */
  as?: T
} & Extra &
  Omit<ComponentPropsWithoutRef<T>, 'as' | keyof Extra>
