/**
 * CSS `<position-area>` — the region of the anchor box a floating layer occupies.
 *
 * `||` binds tighter than `|`, so this is a choice of five mutually exclusive
 * alternatives: physical x/y axes, block/inline axes, their self- variants, and
 * two standalone `{1,2}` keyword pairs.
 *
 * https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/position-area_value
 */
export type PositionArea =
  | EitherOrder<XAxis, YAxis>
  | EitherOrder<BlockAxis, InlineAxis>
  | EitherOrder<SelfBlockAxis, SelfInlineAxis>
  | OneOrTwo<StartEnd>
  | OneOrTwo<SelfStartEnd>

/** A `||` group: one side, or both, in either order. */
type EitherOrder<A extends string, B extends string> = A | B | `${A} ${B}` | `${B} ${A}`

/** A `{1,2}` group: one keyword, or two space-separated. */
type OneOrTwo<X extends string> = X | `${X} ${X}`

type XAxis =
  | 'left'
  | 'center'
  | 'right'
  | 'span-left'
  | 'span-right'
  | 'x-start'
  | 'x-end'
  | 'span-x-start'
  | 'span-x-end'
  | 'self-x-start'
  | 'self-x-end'
  | 'span-self-x-start'
  | 'span-self-x-end'
  | 'span-all'

type YAxis =
  | 'top'
  | 'center'
  | 'bottom'
  | 'span-top'
  | 'span-bottom'
  | 'y-start'
  | 'y-end'
  | 'span-y-start'
  | 'span-y-end'
  | 'self-y-start'
  | 'self-y-end'
  | 'span-self-y-start'
  | 'span-self-y-end'
  | 'span-all'

type BlockAxis = 'block-start' | 'center' | 'block-end' | 'span-block-start' | 'span-block-end' | 'span-all'

type InlineAxis = 'inline-start' | 'center' | 'inline-end' | 'span-inline-start' | 'span-inline-end' | 'span-all'

type SelfBlockAxis =
  | 'self-block-start'
  | 'self-block-end'
  | 'span-self-block-start'
  | 'span-self-block-end'
  | 'span-all'

type SelfInlineAxis =
  | 'self-inline-start'
  | 'self-inline-end'
  | 'span-self-inline-start'
  | 'span-self-inline-end'
  | 'span-all'

type StartEnd = 'start' | 'center' | 'end' | 'span-start' | 'span-end' | 'span-all'

type SelfStartEnd = 'self-start' | 'center' | 'self-end' | 'span-self-start' | 'span-self-end' | 'span-all'
