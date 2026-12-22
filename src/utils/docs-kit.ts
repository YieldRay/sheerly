// Shared types and helpers for the colocated component docs (`src/*.docs.tsx`).
//
// StateProxy resolves URL strings with control defaults:
// - boolean: presence becomes true; assign true/false to add/remove the key.
//   Use for native boolean attributes or demo switches such as icon/footer.
// - text/select: string or undefined; assign null to remove the key. Empty text
//   is retained; an empty select resets to its default. Invalid options reset too.
//   String-valued states such as aria-invalid use select, not boolean.
// Bind controlled inputs with `value={s.value ?? ''}` and write preview changes
// back through the proxy. Uncontrolled example fields only update the snippet.
// Controls may describe demo content, HTML attributes, or inline "--*" CSS vars.

import type { CSSProperties, HTMLAttributes, ReactNode } from 'react'
import type { PositionArea } from './position-area'

export type Control = {
  key: string
  label: string
  default?: string
} & ({ type: 'select'; options: { label: string; value: string }[] }
  | { type: 'boolean' | 'text' })

/** A documented HTML attribute accepted by the component's React wrapper. */
export interface PropRow {
  name: string
  /** Display-only type hint, not the serializer's attribute schema. */
  type: string
  default: string
  desc: string
}

/** A documented CSS custom property or declaration (no class hooks). */
export interface CssRow {
  name: string
  type: string
  default: string
  desc: string
}

/** All values are strings. A key present == attribute set; absent == omitted. */
export type State = Record<string, string>

// Control values are strings or booleans at runtime; a heterogeneous index
// needs `any` to support both without per-entry casts.
export type StateProxy = Record<string, any>

export interface ComponentDocs {
  name: string
  description: string
  controls: Control[]
  props: PropRow[]
  css?: CssRow[]
  render: (s: StateProxy) => ReactNode
}

export interface Component extends ComponentDocs {
  slug: string
}

/* --- Shared docs constants --- */

// Default-column display values: unset string and not applicable.
export const UNSET = '""'
export const NONE = '\u2014'

// The platform focuses the first [autofocus] item when a popover shows; the
// lowercase attribute must reach the DOM (React's autoFocus only focuses on mount).
export const autofocusItem = { autofocus: '' } as HTMLAttributes<HTMLElement>

export const ariaInvalidControl = {
  key: 'aria-invalid', label: 'Invalid', type: 'select',
  options: [
    { label: 'Unset', value: '' },
    { label: 'True', value: 'true' },
    { label: 'False', value: 'false' },
  ],
} satisfies Control

/* --- Position-area options --- */

// Keyword groups follow the position-area grammar; combinations are built below.
const X_AXIS = [
  'left', 'center', 'right', 'span-left', 'span-right',
  'x-start', 'x-end', 'span-x-start', 'span-x-end',
  'self-x-start', 'self-x-end', 'span-self-x-start', 'span-self-x-end',
  'span-all',
] as const satisfies readonly PositionArea[]
const Y_AXIS = [
  'top', 'center', 'bottom', 'span-top', 'span-bottom',
  'y-start', 'y-end', 'span-y-start', 'span-y-end',
  'self-y-start', 'self-y-end', 'span-self-y-start', 'span-self-y-end',
  'span-all',
] as const satisfies readonly PositionArea[]
const BLOCK_AXIS = ['block-start', 'center', 'block-end', 'span-block-start', 'span-block-end', 'span-all'] as const satisfies readonly PositionArea[]
const INLINE_AXIS = ['inline-start', 'center', 'inline-end', 'span-inline-start', 'span-inline-end', 'span-all'] as const satisfies readonly PositionArea[]
const SELF_BLOCK_AXIS = ['self-block-start', 'self-block-end', 'span-self-block-start', 'span-self-block-end', 'span-all'] as const satisfies readonly PositionArea[]
const SELF_INLINE_AXIS = ['self-inline-start', 'self-inline-end', 'span-self-inline-start', 'span-self-inline-end', 'span-all'] as const satisfies readonly PositionArea[]
const START_END = ['start', 'center', 'end', 'span-start', 'span-end', 'span-all'] as const satisfies readonly PositionArea[]
const SELF_START_END = ['self-start', 'center', 'self-end', 'span-self-start', 'span-self-end', 'span-all'] as const satisfies readonly PositionArea[]

/** A `||` group: either side, or both, in either order. */
const eitherOrder = <A extends PositionArea, B extends PositionArea>(
  a: readonly A[],
  b: readonly B[],
): PositionArea[] =>
  [...a, ...b, ...a.flatMap((x) => b.flatMap((y) => [`${x} ${y}`, `${y} ${x}`]))] as PositionArea[]

/** A `{1,2}` group: one keyword, or two. */
const oneOrTwo = <A extends PositionArea>(x: readonly A[]): PositionArea[] =>
  [...x, ...x.flatMap((a) => x.map((b) => `${a} ${b}`))] as PositionArea[]

const POSITION_AREA_VALUES: PositionArea[] = [
  ...new Set([
    ...eitherOrder(X_AXIS, Y_AXIS),
    ...eitherOrder(BLOCK_AXIS, INLINE_AXIS),
    ...eitherOrder(SELF_BLOCK_AXIS, SELF_INLINE_AXIS),
    ...oneOrTwo(START_END),
    ...oneOrTwo(SELF_START_END),
  ]),
]

export const POSITION_AREA_OPTIONS = POSITION_AREA_VALUES.map((value) => ({ label: value, value }))

/* --- Inline CSS variable helpers --- */

// Omit unset custom properties and implicit defaults from the inline style.
export const cssVars = (
  s: StateProxy,
  keys: string[],
  defaults: Record<string, string> = {},
  base?: CSSProperties,
): CSSProperties | undefined => {
  const style: Record<string, string> = {}
  for (const k of keys) {
    if (!(k in s)) continue
    const v = s[k]
    if (v === '' || v === defaults[k]) continue
    style[k] = v
  }
  const merged = { ...(base as Record<string, unknown>), ...style }
  return Object.keys(merged).length ? (merged as CSSProperties) : undefined
}
