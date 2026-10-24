// Component registry for the Sheerly docs.
//
// Each entry declares:
//   - meta: name + short description
//   - controls: the interactive props shown in the right panel
//   - props: the static reference table (Prop / Type / Default + desc)
//   - render(state): returns JSX. React mounts it into the preview canvas,
//     and the code snippet is derived from the mounted node's outerHTML —
//     so preview and snippet share one source of truth, in real time.
//
// Model: components are pure HTML/CSS. The underlying URL-backed state is a
// presence map of STRINGS (HTML has no other type): a key *present* (incl. "")
// means the attribute is set; *absent* means omitted.
//
// render() does NOT receive that raw map — it receives a two-way `StateProxy`
// (see the type below; App.tsx builds it). The control `type` governs coercion,
// so render() reads/writes each key in its natural shape:
//   - boolean control  → reads as a real boolean; assign a boolean to toggle
//                         presence. Only for genuine HTML boolean attributes
//                         (checked / disabled / open).
//   - select / text    → reads as a string (or undefined when absent, so the
//                         attribute omits); assign a string to set, null to
//                         delete ("" also deletes for a select). String-valued
//                         on/off attributes (aria-invalid, data-disabled) are
//                         therefore SELECT controls, not boolean toggles.
// Interacting with the live preview writes straight back through the proxy →
// state → URL → controls → snippet, so every interactive render is controlled
// (value/checked + onChange, or onToggle/onClick assigning state.x = …).
//
// A prop is a plain HTML attribute unless its name starts with "--", in which
// case it is a CSS custom property applied via inline style.

import type { CSSProperties, ReactNode } from 'react'
import type { PositionArea } from '../src/utils/position-area'
import { PlusIcon, ItalicIcon, InboxIcon, ChevronRightIcon } from './components/icons'

export type ControlType = 'select' | 'boolean' | 'text'

export interface Control {
  key: string
  label: string
  type: ControlType
  options?: { label: string; value: string }[]
  default?: string
}

export interface PropRow {
  /** HTML attribute, or a CSS custom property when it starts with "--". */
  name: string
  /**
   * A TypeScript-style type string (documentation hint only — HTML values are
   * always strings at runtime). Use a primitive (`string`, `number`, `boolean`),
   * a union of literals (`'"xs" | "sm" | "default" | "lg"'`), or a plain label
   * for anything else (e.g. `"Method"`, `"Inline"`).
   */
  type: string
  default: string
  desc: string
}

/** All values are strings. A key present == attribute set; absent == omitted. */
export type State = Record<string, string>

/**
 * The object passed to render(). It's a live Proxy over the URL-backed state,
 * indexed by control key. The *control type* decides how a key reads and writes
 * (App.tsx builds the traps):
 *
 *   - boolean → reads as a real `boolean` (present == true). Assigning a boolean
 *     toggles presence. Use for genuine HTML boolean attributes:
 *     `disabled={state.disabled}`, `checked={state.checked}`.
 *   - select / text → reads as a `string` (coalesced to "" when unset, so it is
 *     always a valid controlled value). Assigning a string sets it; assigning
 *     "" for a boolean-less value key means empty. Use directly:
 *     `value={state.value}`, `aria-invalid={state['aria-invalid']}`.
 *
 * Deleting (attribute absent) is done by assigning `null` (or `false` to a
 * boolean). render() never needs `'key' in state`, `?? ''`, or `? 'x' : undefined`.
 *
 * Values are intentionally typed as `any` (an index signature): the *control
 * type* — not the static type — governs coercion, and no single concrete type
 * is assignable to every call site at once (`value={s.value}` wants string,
 * `disabled={s.disabled}` wants boolean, `s.keys.split(',')` wants string
 * methods, `s.footer ? …` wants truthiness). `any` lets render() read and write
 * each key in whatever shape its control type implies.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type StateProxy = Record<string, any>

export interface Component {
  slug: string
  name: string
  description: string
  controls: Control[]
  props: PropRow[]
  render: (s: StateProxy) => ReactNode
}

// ---------- render helpers ----------

// Placeholders for the props table's Default column.
// UNSET: the attribute has no default — it's absent (or "") unless set. Shown
// as "" since HTML has no nil.
const UNSET = '""'
// NONE: the prop isn't a value-bearing attribute — a method, class, inline
// style, or a presence-based boolean attribute (disabled/checked/open) that is
// simply absent when off. So a string default is not applicable; shown as an
// em dash.
const NONE = '\u2014'

// The keyword groups of the <position-area> grammar, mirroring the PositionArea
// type. Each group is checked against the type, so the control can only offer
// values the prop accepts.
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

// The cast covers the combination of two keywords; the groups above are what the
// type checks, so an unknown keyword fails to compile.
/** A `||` group: either side, or both, in either order. */
const eitherOrder = <A extends PositionArea, B extends PositionArea>(
  a: readonly A[],
  b: readonly B[],
): PositionArea[] =>
  [...a, ...b, ...a.flatMap((x) => b.flatMap((y) => [`${x} ${y}`, `${y} ${x}`]))] as PositionArea[]

/** A `{1,2}` group: one keyword, or two. */
const oneOrTwo = <A extends PositionArea>(x: readonly A[]): PositionArea[] =>
  [...x, ...x.flatMap((a) => x.map((b) => `${a} ${b}`))] as PositionArea[]

// Every <position-area> the prop accepts, labelled by value, so the Position
// control can express any placement the prop can.
const POSITION_AREA_VALUES: PositionArea[] = [
  ...new Set([
    ...eitherOrder(X_AXIS, Y_AXIS),
    ...eitherOrder(BLOCK_AXIS, INLINE_AXIS),
    ...eitherOrder(SELF_BLOCK_AXIS, SELF_INLINE_AXIS),
    ...oneOrTwo(START_END),
    ...oneOrTwo(SELF_START_END),
  ]),
]

const POSITION_AREA_OPTIONS = POSITION_AREA_VALUES.map((value) => ({ label: value, value }))

// render() reads/writes through the StateProxy: `s.propName` yields a string
// (or undefined when absent) for text/select controls, and a real boolean for
// boolean controls. Assigning writes back (null / "" deletes). No `'key' in s`
// or `?? ''` gymnastics needed — the control type does the coercion.

/**
 * Merge "--*" custom-property props from state into a style object. A key is
 * skipped when it's absent, empty, or equal to its implicit default in
 * `defaults` (so the default value adds no inline style).
 */
const cssVars = (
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

// A reusable `aria-invalid` control. It's a select (true / false / unset), not
// a boolean toggle, so render() can bind it directly: `aria-invalid={s['aria-invalid']}`.
const ariaInvalidControl = {
  key: 'aria-invalid', label: 'Invalid', type: 'select',
  options: [
    { label: 'Unset', value: '' },
    { label: 'True', value: 'true' },
    { label: 'False', value: 'false' },
  ],
} satisfies Control

// ---------- components ----------

const button: Component = {
  slug: 'button',
  name: 'Button',
  description:
    'A primary action — link or button — in seven variants, four sizes, with an optional icon.',
  controls: [
    { key: 'label', label: 'Label', type: 'text', default: 'Label' },
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'primary',
      options: [
        { label: 'Primary', value: 'primary' },
        { label: 'Secondary', value: 'secondary' },
        { label: 'Muted', value: 'muted' },
        { label: 'Ghost', value: 'ghost' },
        { label: 'Outline', value: 'outline' },
        { label: 'Destructive', value: 'destructive' },
        { label: 'Link', value: 'link' },
      ],
    },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'XS', value: 'xs' },
        { label: 'SM', value: 'sm' },
        { label: 'Default', value: 'default' },
        { label: 'LG', value: 'lg' },
      ],
    },
    {
      key: 'data-rounded', label: 'Shape', type: 'select',
      options: [
        { label: 'Square', value: '' },
        { label: 'Rounded', value: 'full' },
      ],
    },
    { key: 'icon', label: 'Leading icon', type: 'boolean' },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'data-variant', type: '"primary" | "secondary" | "muted" | "ghost" | "outline" | "destructive" | "link"', default: '"primary"', desc: 'Visual style.' },
    { name: 'data-size', type: '"xs" | "sm" | "default" | "lg"', default: '"default"', desc: 'xs (24px), sm (28px), default (32px), lg (36px).' },
    { name: 'data-rounded', type: '"full"', default: UNSET, desc: 'Pill shape.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the element.' },
    { name: 'aria-expanded', type: '"true"', default: UNSET, desc: 'Pressed look on outline/secondary/ghost while its popup is open.' },
    { name: 'aria-invalid', type: '"true"', default: UNSET, desc: 'Destructive border + ring.' },
  ],
  render(s) {
    return (
      <button
        className="sheerly-button"
        data-variant={s['data-variant']}
        data-size={s['data-size']}
        data-rounded={s['data-rounded']}
        disabled={s.disabled}
      >
        {s.icon && <PlusIcon data-icon="inline-start" />}
        {s.label}
      </button>
    )
  },
}

const buttonGroup: Component = {
  slug: 'button-group',
  name: 'Button Group',
  description:
    'A container that fuses related buttons — or buttons with an input, select or text — into one bar. Nest groups to space sub-groups apart.',
  controls: [
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'outline',
      options: [
        { label: 'Outline', value: 'outline' },
        { label: 'Secondary', value: 'secondary' },
      ],
    },
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical', value: 'vertical' },
      ],
    },
    { key: 'separator', label: 'Separator', type: 'boolean' },
  ],
  props: [
    { name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', desc: 'Stacking direction (on the root).' },
    { name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"vertical"', desc: 'Divider direction (on .sheerly-button-group-separator).' },
    { name: 'role', type: '"group"', default: UNSET, desc: 'On the root; the React wrapper sets it for you.' },
  ],
  render(s) {
    const vertical = s['data-orientation'] === 'vertical'
    return (
      <div className="flex flex-col gap-6">
        <div className="sheerly-button-group" role="group" aria-label="Button group" data-orientation={s['data-orientation']}>
          <button className="sheerly-button" data-variant={s['data-variant']}>Button</button>
          {s.separator && (
            <div className="sheerly-button-group-separator" role="separator" data-orientation={vertical ? 'horizontal' : undefined} />
          )}
          <button className="sheerly-button" data-variant={s['data-variant']}>Group</button>
          <button className="sheerly-button" data-variant={s['data-variant']} data-size="icon" aria-label="Add">
            <PlusIcon />
          </button>
        </div>
        <div className="sheerly-button-group" role="group" aria-label="Filter group" data-orientation={s['data-orientation']}>
          <span className="sheerly-button-group-text">Sort by</span>
          <input className="sheerly-input" type="text" placeholder="Type to filter…" aria-label="Filter" />
          <button className="sheerly-button" data-variant={s['data-variant']}>Apply</button>
        </div>
      </div>
    )
  },
}

const input: Component = {
  slug: 'input',
  name: 'Input',
  description: 'A single-line text field in three sizes, with error and disabled states.',
  controls: [
    { key: 'value', label: 'Value', type: 'text', default: '' },
    { key: 'placeholder', label: 'Placeholder', type: 'text', default: 'Email' },
    {
      key: 'type', label: 'Type', type: 'select', default: 'text',
      options: [
        { label: 'Text', value: 'text' },
        { label: 'Email', value: 'email' },
        { label: 'Password', value: 'password' },
      ],
    },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'SM', value: 'sm' },
        { label: 'Default', value: 'default' },
        { label: 'LG', value: 'lg' },
      ],
    },
    ariaInvalidControl,
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'type', type: 'string', default: '"text"', desc: 'Native input type.' },
    { name: 'value', type: 'string', default: UNSET, desc: 'Field value.' },
    { name: 'placeholder', type: 'string', default: UNSET, desc: 'Placeholder text.' },
    { name: 'data-size', type: '"sm" | "default" | "lg"', default: '"default"', desc: 'sm (28px), default (32px), lg (36px).' },
    { name: 'aria-invalid', type: '"true" | "false"', default: UNSET, desc: 'Shows the destructive error ring.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the field.' },
  ],
  render(s) {
    return (
      <input
        className="sheerly-input w-65"
        type={s.type}
        value={s.value}
        onChange={(e) => { s.value = e.target.value }}
        placeholder={s.placeholder}
        data-size={s['data-size']}
        aria-invalid={s['aria-invalid']}
        disabled={s.disabled}
      />
    )
  },
}

const badge: Component = {
  slug: 'badge',
  name: 'Badge',
  description: 'A small pill-shaped label in nine color variants.',
  controls: [
    { key: 'label', label: 'Label', type: 'text', default: 'Badge' },
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Secondary', value: 'secondary' },
        { label: 'Destructive', value: 'destructive' },
        { label: 'Outline', value: 'outline' },
        { label: 'Ghost', value: 'ghost' },
        { label: 'Link', value: 'link' },
        { label: 'Success', value: 'success' },
        { label: 'Warning', value: 'warning' },
        { label: 'Error', value: 'error' },
        { label: 'Blue', value: 'blue' },
      ],
    },
    { key: 'icon', label: 'Leading icon', type: 'boolean' },
  ],
  props: [
    { name: 'data-variant', type: '"default" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "blue"', default: '"default"', desc: 'Color variant. Hover states apply when rendered as a link.' },
    { name: 'data-icon', type: '"inline-start" | "inline-end"', default: UNSET, desc: 'On an svg child: tightens the padding on that side.' },
    { name: 'aria-invalid', type: '"true"', default: UNSET, desc: 'Destructive border + ring.' },
  ],
  render(s) {
    return (
      <span className="sheerly-badge" data-variant={s['data-variant']}>
        {s.icon && <PlusIcon data-icon="inline-start" />}
        {s.label}
      </span>
    )
  },
}

const alert: Component = {
  slug: 'alert',
  name: 'Alert',
  description:
    'A callout for user attention. The leading icon is embedded in CSS and swaps per variant; a custom icon child replaces it.',
  controls: [
    { key: 'title', label: 'Title', type: 'text', default: 'Heads up!' },
    {
      key: 'description',
      label: 'Description',
      type: 'text',
      default: 'You can add components to your app using the CLI.',
    },
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Info', value: 'info' },
        { label: 'Success', value: 'success' },
        { label: 'Warning', value: 'warning' },
        { label: 'Destructive', value: 'destructive' },
      ],
    },
    { key: 'icon', label: 'Custom icon', type: 'boolean' },
  ],
  props: [
    { name: 'data-variant', type: '"default" | "info" | "success" | "warning" | "destructive"', default: '"default"', desc: 'Color variant; also swaps the embedded icon.' },
    { name: 'sheerly-alert-icon', type: 'class', default: NONE, desc: 'On a direct-child icon: replaces the embedded glyph.' },
  ],
  render(s) {
    return (
      <div className="sheerly-alert" role="alert" data-variant={s['data-variant']}>
        {s.icon && <InboxIcon className="sheerly-alert-icon" aria-hidden="true" />}
        <div className="sheerly-alert-title">{s.title}</div>
        <div className="sheerly-alert-description">{s.description}</div>
        <div className="sheerly-alert-action">
          <button className="sheerly-button" data-variant="outline" data-size="sm">Undo</button>
        </div>
      </div>
    )
  },
}

const switchComp: Component = {
  slug: 'switch',
  name: 'Switch',
  description: 'A toggle switch built on a native checkbox with role="switch".',
  controls: [
    { key: 'label', label: 'Label', type: 'text', default: 'Notifications' },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'SM', value: 'sm' },
      ],
    },
    { key: 'checked', label: 'Checked', type: 'boolean' },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'checked', type: 'boolean', default: NONE, desc: 'On/off state.' },
    { name: 'data-size', type: '"default" | "sm"', default: '"default"', desc: 'Size.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the switch.' },
  ],
  render(s) {
    return (
      <div className="flex items-center gap-2">
        <input
          className="sheerly-switch"
          type="checkbox"
          role="switch"
          id="sw"
          data-size={s['data-size']}
          checked={s.checked}
          onChange={(e) => { s.checked = e.target.checked }}
          disabled={s.disabled}
        />
        <label className="sheerly-label" htmlFor="sw">{s.label}</label>
      </div>
    )
  },
}

const avatar: Component = {
  slug: 'avatar',
  name: 'Avatar',
  description: 'A user avatar with image or initials fallback, in four sizes.',
  controls: [
    {
      key: 'kind', label: 'Content', type: 'select', default: 'image',
      options: [
        { label: 'Image', value: 'image' },
        { label: 'Fallback', value: 'fallback' },
      ],
    },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'SM', value: 'sm' },
        { label: 'Default', value: 'default' },
        { label: 'LG', value: 'lg' },
        { label: 'XL', value: 'xl' },
      ],
    },
    { key: 'initials', label: 'Initials', type: 'text', default: 'CN' },
    { key: 'badge', label: 'Badge', type: 'boolean' },
  ],
  props: [
    { name: 'data-size', type: '"sm" | "default" | "lg" | "xl"', default: '"default"', desc: 'sm (24px), default (32px), lg (40px), xl (56px).' },
  ],
  render(s) {
    return (
      <div className="flex items-center gap-6">
        <div className="sheerly-avatar" data-size={s['data-size']}>
          {s.kind === 'fallback'
            ? <span className="sheerly-avatar-fallback">{s.initials}</span>
            : <img src="https://github.com/shadcn.png" alt="avatar" />}
          {s.badge && <span className="sheerly-avatar-badge" />}
        </div>
        <div className="sheerly-avatar-group">
          <div className="sheerly-avatar"><img src="https://github.com/shadcn.png" alt="shadcn" /></div>
          <div className="sheerly-avatar"><span className="sheerly-avatar-fallback">CN</span></div>
          <div className="sheerly-avatar"><span className="sheerly-avatar-fallback">JD</span></div>
          <span className="sheerly-avatar-group-count">+5</span>
        </div>
      </div>
    )
  },
}

const progress: Component = {
  slug: 'progress',
  name: 'Progress',
  description: 'A native progress bar in five color variants and three sizes.',
  controls: [
    { key: 'value', label: 'Value', type: 'text', default: '60' },
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Blue', value: 'blue' },
        { label: 'Success', value: 'success' },
        { label: 'Error', value: 'error' },
        { label: 'Warning', value: 'warning' },
      ],
    },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'SM', value: 'sm' },
        { label: 'Default', value: 'default' },
        { label: 'LG', value: 'lg' },
      ],
    },
    { key: 'label', label: 'Label', type: 'text', default: '' },
  ],
  props: [
    { name: 'value', type: 'number', default: UNSET, desc: 'Current value (0-max).' },
    { name: 'data-variant', type: '"default" | "blue" | "success" | "error" | "warning"', default: '"default"', desc: 'Color variant.' },
    { name: 'data-size', type: '"sm" | "default" | "lg"', default: '"default"', desc: 'sm (4px), default (8px), lg (12px).' },
  ],
  render(s) {
    const bar = (
      <progress
        className="sheerly-progress"
        data-variant={s['data-variant']}
        data-size={s['data-size']}
        value={Number(s.value) || 0}
        max={100}
      />
    )
    if (!s.label) return <div className="w-70">{bar}</div>
    return (
      <div className="sheerly-progress-group w-70">
        <span className="sheerly-progress-label">{s.label}</span>
        <span className="sheerly-progress-value">{Number(s.value) || 0}%</span>
        {bar}
      </div>
    )
  },
}

const spinner: Component = {
  slug: 'spinner',
  name: 'Spinner',
  description: 'An animated loading spinner in four sizes. The glyph is embedded in CSS, so no <svg> child is needed.',
  controls: [
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'SM', value: 'sm' },
        { label: 'Default', value: 'default' },
        { label: 'MD', value: 'md' },
        { label: 'LG', value: 'lg' },
      ],
    },
  ],
  props: [{ name: 'data-size', type: '"sm" | "default" | "md" | "lg"', default: '"default"', desc: 'Size.' }],
  render(s) {
    return (
      <span className="sheerly-spinner" data-size={s['data-size']} role="status" aria-label="Loading" />
    )
  },
}

const label: Component = {
  slug: 'label',
  name: 'Label',
  description: 'A form label with an optional disabled (muted) state.',
  controls: [
    { key: 'text', label: 'Text', type: 'text', default: 'Username' },
    {
      key: 'data-disabled', label: 'Disabled', type: 'select',
      options: [
        { label: 'Unset', value: '' },
        { label: 'True', value: 'true' },
      ],
    },
  ],
  props: [
    { name: 'for', type: 'string', default: UNSET, desc: 'ID of the associated control.' },
    { name: 'data-disabled', type: '"true"', default: NONE, desc: 'Muted state.' },
  ],
  render(s) {
    return (
      <label className="sheerly-label" data-disabled={s['data-disabled']}>
        {s.text}
      </label>
    )
  },
}

const textarea: Component = {
  slug: 'textarea',
  name: 'Textarea',
  description: 'A multi-line text field that auto-sizes to its content.',
  controls: [
    { key: 'value', label: 'Value', type: 'text', default: '' },
    { key: 'placeholder', label: 'Placeholder', type: 'text', default: 'Write something...' },
    ariaInvalidControl,
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'value', type: 'string', default: UNSET, desc: 'Field value.' },
    { name: 'placeholder', type: 'string', default: UNSET, desc: 'Placeholder text.' },
    { name: 'aria-invalid', type: '"true" | "false"', default: UNSET, desc: 'Shows the error ring.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the field.' },
  ],
  render(s) {
    return (
      <textarea
        className="sheerly-textarea w-75"
        value={s.value}
        onChange={(e) => { s.value = e.target.value }}
        placeholder={s.placeholder}
        aria-invalid={s['aria-invalid']}
        disabled={s.disabled}
      />
    )
  },
}

const checkbox: Component = {
  slug: 'checkbox',
  name: 'Checkbox',
  description: 'A checkbox with checked, disabled and invalid states.',
  controls: [
    { key: 'label', label: 'Label', type: 'text', default: 'Accept terms' },
    { key: 'checked', label: 'Checked', type: 'boolean' },
    ariaInvalidControl,
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'checked', type: 'boolean', default: NONE, desc: 'Checked state.' },
    { name: 'aria-invalid', type: '"true" | "false"', default: UNSET, desc: 'Shows the error ring.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the checkbox.' },
  ],
  render(s) {
    return (
      <div className="flex items-center gap-2">
        <input
          className="sheerly-checkbox"
          type="checkbox"
          id="cb"
          checked={s.checked}
          onChange={(e) => { s.checked = e.target.checked }}
          aria-invalid={s['aria-invalid']}
          disabled={s.disabled}
        />
        <label className="sheerly-label" htmlFor="cb">{s.label}</label>
      </div>
    )
  },
}

const kbd: Component = {
  slug: 'kbd',
  name: 'Kbd',
  description: 'Keyboard key hints, optionally grouped into a combo.',
  controls: [{ key: 'keys', label: 'Keys (comma sep)', type: 'text', default: '\u2318, K' }],
  props: [],
  render(s) {
    const keys = String(s.keys || '').split(',').map((k) => k.trim()).filter(Boolean)
    return (
      <span className="sheerly-kbd-group">
        {keys.map((k, i) => <kbd className="sheerly-kbd" key={i}>{k}</kbd>)}
      </span>
    )
  },
}

const separator: Component = {
  slug: 'separator',
  name: 'Separator',
  description: 'A thin dividing line, horizontal or vertical.',
  controls: [
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical', value: 'vertical' },
      ],
    },
  ],
  props: [{ name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', desc: 'Line direction.' }],
  render(s) {
    if (s['data-orientation'] === 'vertical') {
      return (
        <div className="flex h-6 items-center gap-3">
          <span className="text-sm">Docs</span>
          <div className="sheerly-separator" data-orientation="vertical" />
          <span className="text-sm">Source</span>
        </div>
      )
    }
    return (
      <div className="w-70">
        <p className="text-sm">Above</p>
        <div className="sheerly-separator my-2" />
        <p className="text-sm">Below</p>
      </div>
    )
  },
}

const slider: Component = {
  slug: 'slider',
  name: 'Slider',
  description: 'A native range input styled as a slider.',
  controls: [
    { key: 'value', label: 'Value', type: 'text', default: '50' },
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical', value: 'vertical' },
      ],
    },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'value', type: 'number', default: UNSET, desc: 'Current value.' },
    { name: 'min / max', type: 'number', default: '0 / 100', desc: 'Range bounds.' },
    { name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', desc: 'Vertical puts min at the bottom; set your own height.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the slider.' },
  ],
  render(s) {
    const vertical = s['data-orientation'] === 'vertical'
    return (
      <input
        className={vertical ? 'sheerly-slider h-40' : 'sheerly-slider w-70'}
        type="range"
        min={0}
        max={100}
        value={Number(s.value) || 0}
        onChange={(e) => { s.value = e.target.value }}
        disabled={s.disabled}
        data-orientation={s['data-orientation']}
      />
    )
  },
}

const select: Component = {
  slug: 'select',
  name: 'Select',
  description: 'A styled native select using the customizable select API (appearance: base-select).',
  controls: [
    {
      key: 'value', label: 'Value', type: 'select', default: '',
      options: [
        { label: 'Choose an option', value: '' },
        { label: 'Option 1', value: '1' },
        { label: 'Option 2', value: '2' },
        { label: 'Option 3', value: '3' },
      ],
    },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'SM', value: 'sm' },
        { label: 'Default', value: 'default' },
        { label: 'LG', value: 'lg' },
      ],
    },
    ariaInvalidControl,
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'data-size', type: '"sm" | "default" | "lg"', default: '"default"', desc: 'Size.' },
    { name: 'aria-invalid', type: '"true" | "false"', default: UNSET, desc: 'Shows the error ring.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the select.' },
  ],
  render(s) {
    return (
      <select
        className="sheerly-select"
        data-size={s['data-size']}
        aria-invalid={s['aria-invalid']}
        disabled={s.disabled}
        value={s.value || ''}
        onChange={(e) => { s.value = e.target.value }}
      >
        <button><selectedcontent></selectedcontent></button>
        <option value="">Choose an option</option>
        <option value="1">Option 1</option>
        <option value="2">Option 2</option>
        <option value="3">Option 3</option>
      </select>
    )
  },
}

const tabs: Component = {
  slug: 'tabs',
  name: 'Tabs',
  description: 'A tabbed interface in a default or line variant.',
  controls: [
    {
      key: 'active', label: 'Active tab', type: 'select', default: 'account',
      options: [
        { label: 'Account', value: 'account' },
        { label: 'Password', value: 'password' },
      ],
    },
    {
      key: 'data-variant', label: 'Variant', type: 'select',
      options: [
        { label: 'Default', value: '' },
        { label: 'Line', value: 'line' },
      ],
    },
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical', value: 'vertical' },
      ],
    },
  ],
  props: [
    { name: 'data-variant', type: '"line"', default: UNSET, desc: 'Variant (on the list); omit for the default style.' },
    { name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', desc: 'Orientation (on the root); vertical stacks list and panels side by side.' },
    { name: 'aria-selected', type: '"true" | "false"', default: UNSET, desc: 'Marks the active trigger.' },
    { name: 'aria-disabled', type: '"true"', default: UNSET, desc: 'Disables a trigger (alias of disabled).' },
    { name: 'data-icon', type: '"inline-start" | "inline-end"', default: UNSET, desc: 'On an svg child: tightens trigger padding on that side.' },
  ],
  render(s) {
    const active = s.active || 'account'
    const tabList: [string, string, string][] = [
      ['account', 'Account', 'Make changes to your account here.'],
      ['password', 'Password', 'Change your password here.'],
    ]
    const body = tabList.find(([id]) => id === active)?.[2]
    return (
      <div className="sheerly-tabs w-100" data-orientation={s['data-orientation']}>
        <div className="sheerly-tabs-list" data-variant={s['data-variant']} role="tablist">
          {tabList.map(([id, txt]) => (
            <button
              key={id}
              className="sheerly-tabs-trigger"
              role="tab"
              aria-selected={active === id ? 'true' : 'false'}
              data-state={active === id ? 'active' : undefined}
              onClick={() => { s.active = id }}
            >
              {txt}
            </button>
          ))}
        </div>
        <div className="sheerly-tabs-content">
          <p className="py-2 text-sm">{body}</p>
        </div>
      </div>
    )
  },
}

const tooltip: Component = {
  slug: 'tooltip',
  name: 'Tooltip',
  description: 'A hover/focus tooltip using popover="hint" + anchor positioning.',
  controls: [
    { key: 'text', label: 'Text', type: 'text', default: 'Add to library' },
    { key: '--sheerly-position-area', label: 'Position', type: 'select', default: 'block-start', options: POSITION_AREA_OPTIONS },
    { key: 'kbd', label: 'Kbd inside', type: 'boolean' },
  ],
  props: [
    { name: '--sheerly-position-area', type: '<position-area>', default: '"block-start"', desc: 'CSS var: placement relative to the anchor — block-start, top, span-all, …' },
  ],
  render(s) {
    const style = cssVars(s, ['--sheerly-position-area'], { '--sheerly-position-area': 'block-start' })
    // Flat (wrapper-free) variant: the trigger declares its own unique
    // anchor-name and the content points at it via position-anchor. No
    // .sheerly-tooltip wrapper / anchor-scope needed since the name is unique.
    const flatContentStyle = { ...style, positionAnchor: '--tip-flat' } as React.CSSProperties
    return (
      <div className="flex gap-4">
        {/* Wrapper variant: shared --sheerly-anchor-tooltip name, scoped by .sheerly-tooltip */}
        <span className="sheerly-tooltip" style={style}>
          <button className="sheerly-button" data-variant="secondary" interestfor="tip-1">Hover me</button>
          <span className="sheerly-tooltip-content" id="tip-1" popover="hint">
            {s.text}
            {s.kbd && <> <kbd className="sheerly-kbd">⌘K</kbd></>}
          </span>
        </span>
        {/* Flat variant: unique anchor-name, no wrapper */}
        <button className="sheerly-button" data-variant="secondary" interestfor="tip-2" style={{ anchorName: '--tip-flat' } as React.CSSProperties}>Hover me too</button>
        <span className="sheerly-tooltip-content" id="tip-2" popover="hint" style={flatContentStyle}>Second tooltip</span>
      </div>
    )
  },
}

const popover: Component = {
  slug: 'popover',
  name: 'Popover',
  description: 'Displays rich content in a floating panel, triggered by a button (command/commandfor + anchor positioning).',
  controls: [
    { key: '--sheerly-position-area', label: 'Position', type: 'select', default: 'block-end', options: POSITION_AREA_OPTIONS },
  ],
  props: [
    { name: 'command', type: '"toggle-popover" | "show-popover" | "hide-popover"', default: NONE, desc: 'Invoker command on the trigger/close button.' },
    { name: 'commandfor', type: 'string', default: NONE, desc: 'id of the popover the button controls.' },
    { name: 'popover', type: '"auto" | "manual"', default: '"auto"', desc: 'Native popover attribute on .sheerly-popover-content.' },
    { name: '--sheerly-position-area', type: '<position-area>', default: '"block-end"', desc: 'CSS var: placement relative to the anchor — block-end, top, span-all, …' },
  ],
  render(s) {
    const style = cssVars(s, ['--sheerly-position-area'], { '--sheerly-position-area': 'block-end' })
    return (
      <span className="sheerly-popover" style={style}>
        <button className="sheerly-button" data-variant="outline" commandfor="$pop" command="toggle-popover">Open popover</button>
        <div className="sheerly-popover-content" id="$pop" popover="" style={{ width: 320, maxWidth: 'none' }}>
          <div className="sheerly-popover-header">
            <h4 className="sheerly-popover-title">Dimensions</h4>
            <p className="sheerly-popover-description">Set the dimensions for the layer.</p>
          </div>
          <div className="grid gap-2" style={{ marginTop: 12 }}>
            <div className="grid grid-cols-3 items-center gap-4">
              <label className="sheerly-label" htmlFor="pop-w">Width</label>
              <input className="sheerly-input col-span-2 h-8" id="pop-w" defaultValue="100%" />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <label className="sheerly-label" htmlFor="pop-maxw">Max. width</label>
              <input className="sheerly-input col-span-2 h-8" id="pop-maxw" defaultValue="300px" />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <label className="sheerly-label" htmlFor="pop-h">Height</label>
              <input className="sheerly-input col-span-2 h-8" id="pop-h" defaultValue="25px" />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <label className="sheerly-label" htmlFor="pop-maxh">Max. height</label>
              <input className="sheerly-input col-span-2 h-8" id="pop-maxh" defaultValue="none" />
            </div>
          </div>
        </div>
      </span>
    )
  },
}

const carousel: Component = {
  slug: 'carousel',
  name: 'Carousel',
  description: 'A pure-CSS carousel (no JS) built on scroll-snap + ::scroll-button() + ::scroll-marker, per the MDN CSS Carousels guide. One slide per page; prev/next buttons and dot markers are browser-generated.',
  controls: [
    { key: 'slides', label: 'Slides', type: 'text', default: '5' },
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical', value: 'vertical' },
      ],
    },
    {
      key: 'data-align', label: 'Align', type: 'select', default: 'center',
      options: [
        { label: 'Start', value: 'start' },
        { label: 'Center', value: 'center' },
        { label: 'End', value: 'end' },
      ],
    },
  ],
  props: [
    { name: 'data-name', type: 'string', default: NONE, desc: 'On each item — accessible name for its generated scroll marker.' },
    { name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', desc: 'Scroll axis; vertical moves buttons above/below and markers to the side.' },
    { name: 'data-align', type: '"start" | "center" | "end"', default: '"center"', desc: 'Snap alignment of the slides.' },
    { name: 'style="width"', type: '<length> | <percentage>', default: '100%', desc: 'Slide width (.sheerly-carousel-item defaults to 100% = one per page; 50% = two, etc.).' },
  ],
  render(s) {
    const n = Math.max(1, Math.min(12, Number.parseInt(s.slides ?? '5', 10) || 5))
    const items = Array.from({ length: n }, (_, i) => i + 1)
    const vertical = s['data-orientation'] === 'vertical'
    // .sheerly-carousel-item defaults to width:100% (one per page); the author
    // still sizes the height/aspect-ratio.
    const itemStyle: React.CSSProperties = {
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      aspectRatio: '1', border: '1px solid var(--sheerly-border)',
      borderRadius: 'var(--sheerly-radius-xl)', fontSize: '2.25rem', fontWeight: 600,
    }
    return (
      <div style={vertical ? { padding: '3rem 0' } : { padding: '0 3rem' }}>
        <ul
          className="sheerly-carousel"
          data-orientation={s['data-orientation']}
          data-align={s['data-align']}
          style={{ width: '20rem', ...(vertical ? { height: '20rem' } : {}) } as React.CSSProperties}
        >
          {items.map((i) => (
            <li key={i} className="sheerly-carousel-item" data-name={`Slide ${i}`} style={itemStyle}>{i}</li>
          ))}
        </ul>
      </div>
    )
  },
}

const hoverCard: Component = {
  slug: 'hover-card',
  name: 'Hover Card',
  description: 'For sighted users to preview content available behind a link — hover-triggered (popover="hint" + interestfor) with a neutral card surface.',
  controls: [
    { key: '--sheerly-position-area', label: 'Position', type: 'select', default: 'block-end', options: POSITION_AREA_OPTIONS },
    { key: '--sheerly-interest-delay', label: 'Delay', type: 'text', default: '0.2s' },
  ],
  props: [
    { name: 'interestfor', type: 'string', default: NONE, desc: 'id of the popover=hint content the trigger reveals on hover/focus.' },
    { name: 'popover', type: '"hint"', default: NONE, desc: 'Native popover attribute on .sheerly-hover-card-content.' },
    { name: '--sheerly-position-area', type: '<position-area>', default: '"block-end"', desc: 'CSS var: placement relative to the anchor — block-end, top, span-all, …' },
    { name: '--sheerly-interest-delay', type: '<time> [<time>]', default: '"0.2s"', desc: 'Trigger interest-delay (open [close]) before the card shows/hides.' },
  ],
  render(s) {
    const style = cssVars(s, ['--sheerly-position-area', '--sheerly-interest-delay'], { '--sheerly-position-area': 'block-end', '--sheerly-interest-delay': '0.2s' })
    return (
      <span className="sheerly-hover-card" style={style}>
        <button className="sheerly-button" data-variant="link" interestfor="$hc">@nextjs</button>
        <div className="sheerly-hover-card-content" id="$hc" popover="hint" style={{ width: 320, maxWidth: 'none' }}>
          <div className="flex gap-4">
            <div className="sheerly-avatar">
              <span className="sheerly-avatar-fallback">VC</span>
            </div>
            <div className="flex flex-col gap-1">
              <h4 className="text-sm font-semibold leading-none">@nextjs</h4>
              <p className="text-sm">The React Framework – created and maintained by @vercel.</p>
              <span className="text-xs text-(--sheerly-muted-foreground)">Joined December 2021</span>
            </div>
          </div>
        </div>
      </span>
    )
  },
}

const dropdownMenu: Component = {
  slug: 'dropdown-menu',
  name: 'Dropdown Menu',
  description:
    'A click-triggered menu built on the native popover API (command/commandfor) + anchor positioning. Submenus are nested popovers opened by their own sub-trigger invoker.',
  controls: [
    { key: '--sheerly-position-area', label: 'Position', type: 'select', default: 'block-end', options: POSITION_AREA_OPTIONS },
    { key: 'submenu', label: 'Submenu', type: 'boolean' },
    { key: 'checkable', label: 'Checkbox + radio items', type: 'boolean' },
    { key: 'destructive', label: 'Destructive item', type: 'boolean' },
    { key: 'disabled', label: 'Disable an item', type: 'boolean' },
  ],
  props: [
    { name: 'command', type: '"toggle-popover" | "show-popover" | "hide-popover"', default: NONE, desc: 'Invoker command on the trigger / sub-trigger button.' },
    { name: 'commandfor', type: 'string', default: NONE, desc: 'id of the menu (or submenu) the button controls.' },
    { name: 'popover', type: '"auto" | "manual"', default: '"auto"', desc: 'Native popover attribute on .sheerly-dropdown-menu-content.' },
    { name: 'data-variant', type: '"destructive"', default: UNSET, desc: 'Destructive styling on a .sheerly-dropdown-menu-item.' },
    { name: 'popovertarget', type: 'string', default: NONE, desc: 'On a .sheerly-dropdown-menu-sub-trigger: id of the submenu it opens (use with popovertargetaction="toggle").' },
    { name: '--sheerly-position-area', type: '<position-area>', default: '"block-end"', desc: 'CSS var: placement relative to the anchor — block-end, top, span-all, …' },
  ],
  render(s) {
    const style = cssVars(s, ['--sheerly-position-area'], { '--sheerly-position-area': 'block-end' })
    return (
      <span className="sheerly-dropdown-menu" style={style}>
        <button className="sheerly-button" data-variant="outline" commandfor="$menu" command="toggle-popover" aria-haspopup="menu">Open</button>
        <div className="sheerly-dropdown-menu-content" id="$menu" popover="" role="menu">
          <div className="sheerly-dropdown-menu-group" role="group">
            <div className="sheerly-dropdown-menu-label">My Account</div>
            <button className="sheerly-dropdown-menu-item" role="menuitem" commandfor="$menu" command="hide-popover">
              Profile
              <span className="sheerly-dropdown-menu-shortcut">⇧⌘P</span>
            </button>
            <button className="sheerly-dropdown-menu-item" role="menuitem" commandfor="$menu" command="hide-popover">
              Billing
              <span className="sheerly-dropdown-menu-shortcut">⌘B</span>
            </button>
            <button className="sheerly-dropdown-menu-item" role="menuitem" commandfor="$menu" command="hide-popover" disabled={s.disabled}>
              Settings
              <span className="sheerly-dropdown-menu-shortcut">⌘S</span>
            </button>
          </div>
          <div className="sheerly-dropdown-menu-separator" role="separator" />
          <div className="sheerly-dropdown-menu-group" role="group">
            <button className="sheerly-dropdown-menu-item" role="menuitem" commandfor="$menu" command="hide-popover">Team</button>
            {s.submenu && (
              <div className="sheerly-dropdown-menu-sub">
                <button className="sheerly-dropdown-menu-sub-trigger" role="menuitem" popoverTarget="$submenu" popoverTargetAction="toggle" aria-haspopup="menu">Invite users</button>
                <div className="sheerly-dropdown-menu-content" id="$submenu" popover="" role="menu">
                  <button className="sheerly-dropdown-menu-item" role="menuitem" commandfor="$menu" command="hide-popover">Email</button>
                  <button className="sheerly-dropdown-menu-item" role="menuitem" commandfor="$menu" command="hide-popover">Message</button>
                  <div className="sheerly-dropdown-menu-separator" role="separator" />
                  <button className="sheerly-dropdown-menu-item" role="menuitem" commandfor="$menu" command="hide-popover">More...</button>
                </div>
              </div>
            )}
          </div>
          {s.checkable && (
            <>
              <div className="sheerly-dropdown-menu-separator" role="separator" />
              <label className="sheerly-dropdown-menu-checkbox-item" role="menuitemcheckbox">
                <input type="checkbox" defaultChecked /> Mark as Read
              </label>
              <label className="sheerly-dropdown-menu-checkbox-item" role="menuitemcheckbox">
                <input type="checkbox" /> Mute Conversation
              </label>
              <div className="sheerly-dropdown-menu-separator" role="separator" />
              <div className="sheerly-dropdown-menu-group" role="group" aria-label="Label as">
                <div className="sheerly-dropdown-menu-label">Label as…</div>
                <label className="sheerly-dropdown-menu-radio-item" role="menuitemradio">
                  <input type="radio" name="$label" defaultChecked /> Personal
                </label>
                <label className="sheerly-dropdown-menu-radio-item" role="menuitemradio">
                  <input type="radio" name="$label" /> Work
                </label>
                <label className="sheerly-dropdown-menu-radio-item" role="menuitemradio">
                  <input type="radio" name="$label" /> Other
                </label>
              </div>
            </>
          )}
          {s.destructive && (
            <>
              <div className="sheerly-dropdown-menu-separator" role="separator" />
              <button className="sheerly-dropdown-menu-item" role="menuitem" data-variant="destructive" commandfor="$menu" command="hide-popover">Log out</button>
            </>
          )}
        </div>
      </span>
    )
  },
}

const card: Component = {
  slug: 'card',
  name: 'Card',
  description: 'A content container with header, content and footer regions.',
  controls: [
    { key: 'title', label: 'Title', type: 'text', default: 'Notifications' },
    { key: 'description', label: 'Description', type: 'text', default: 'You have 3 unread messages.' },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'SM', value: 'sm' },
      ],
    },
    { key: 'footer', label: 'Footer', type: 'boolean' },
    { key: 'borderedHeader', label: 'Bordered header', type: 'boolean' },
  ],
  props: [
    { name: 'data-size', type: '"default" | "sm"', default: '"default"', desc: 'sm is a tighter card (spacing + title font shrink).' },
    { name: 'data-border', type: 'boolean', default: NONE, desc: 'On .sheerly-card-header: bottom divider + matching padding.' },
  ],
  render(s) {
    return (
      <div className="sheerly-card w-85" data-size={s['data-size']}>
        <div className="sheerly-card-header" data-border={s.borderedHeader || undefined}>
          <h3 className="sheerly-card-title">{s.title}</h3>
          <p className="sheerly-card-description">{s.description}</p>
          <div className="sheerly-card-action">
            <button className="sheerly-button" data-variant="outline" data-size="sm">Manage</button>
          </div>
        </div>
        <div className="sheerly-card-content">
          <p className="text-sm">Manage how you receive updates.</p>
        </div>
        {s.footer && (
          <div className="sheerly-card-footer">
            <button className="sheerly-button">Save</button>
          </div>
        )}
      </div>
    )
  },
}

const item: Component = {
  slug: 'item',
  name: 'Item',
  description: 'A versatile row for media, title, description and actions, groupable into lists.',
  controls: [
    { key: 'title', label: 'Title', type: 'text', default: 'Security Alert' },
    { key: 'description', label: 'Description', type: 'text', default: 'New login detected from unknown device.' },
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'outline',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Outline', value: 'outline' },
        { label: 'Muted', value: 'muted' },
      ],
    },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'SM', value: 'sm' },
        { label: 'XS', value: 'xs' },
      ],
    },
    {
      key: 'media', label: 'Media', type: 'select', default: 'icon',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Icon', value: 'icon' },
        { label: 'Avatar', value: 'avatar' },
        { label: 'Image', value: 'image' },
      ],
    },
    { key: 'link', label: 'Link row', type: 'boolean' },
    { key: 'header', label: 'Header', type: 'boolean' },
    { key: 'footer', label: 'Footer', type: 'boolean' },
    { key: 'group', label: 'Group (3 rows)', type: 'boolean' },
  ],
  props: [
    { name: 'data-variant', type: '"default" | "outline" | "muted"', default: '"default"', desc: 'Row surface: transparent, bordered, or muted tint.' },
    { name: 'data-size', type: '"default" | "sm" | "xs"', default: '"default"', desc: 'Row density; xs also shrinks the description text and the group gap.' },
    { name: 'data-variant', type: '"default" | "icon" | "image"', default: '"default"', desc: 'On .sheerly-item-media: sizes icons (16px) or the image box (40px; 32px sm, 24px xs).' },
  ],
  render(s) {
    const Tag = s.link ? 'a' : 'div'
    const media =
      s.media === 'icon' ? (
        <div className="sheerly-item-media" data-variant="icon"><InboxIcon /></div>
      ) : s.media === 'avatar' ? (
        <div className="sheerly-item-media">
          <span className="sheerly-avatar" data-size="lg">
            <img src="https://github.com/shadcn.png" alt="" />
          </span>
        </div>
      ) : s.media === 'image' ? (
        <div className="sheerly-item-media" data-variant="image">
          <img src="https://avatar.vercel.sh/item.png" alt="" />
        </div>
      ) : null

    const actions = (
      <div className="sheerly-item-actions">
        {s.link
          ? <ChevronRightIcon width="16" height="16" />
          : <button className="sheerly-button" data-variant="outline" data-size="sm">Review</button>}
      </div>
    )

    const row = (
      <Tag
        className="sheerly-item"
        data-variant={s['data-variant']}
        data-size={s['data-size']}
        href={s.link ? '#' : undefined}
      >
        {s.header && (
          <div className="sheerly-item-header">
            <span className="text-xs font-medium text-(--sheerly-muted-foreground)">ACCOUNT</span>
            <span className="sheerly-badge" data-variant="secondary">New</span>
          </div>
        )}
        {media}
        <div className="sheerly-item-content">
          <div className="sheerly-item-title">{s.title}</div>
          <p className="sheerly-item-description">{s.description}</p>
        </div>
        {actions}
        {s.footer && (
          <div className="sheerly-item-footer">
            <span className="text-xs text-(--sheerly-muted-foreground)">Updated 2h ago</span>
            <button className="sheerly-button" data-variant="outline" data-size="sm">Save</button>
          </div>
        )}
      </Tag>
    )

    if (!s.group) return <div className="w-80">{row}</div>

    return (
      <div className="sheerly-item-group w-80">
        {row}
        <div className="sheerly-item-separator" role="separator" />
        <a className="sheerly-item" data-variant={s['data-variant']} data-size={s['data-size']} href="#">
          <div className="sheerly-item-content">
            <div className="sheerly-item-title">Visit our documentation</div>
            <p className="sheerly-item-description">Learn how to get started with our components.</p>
          </div>
          <div className="sheerly-item-actions">
            <ChevronRightIcon width="16" height="16" />
          </div>
        </a>
        <div className="sheerly-item" data-variant="muted" data-size={s['data-size']}>
          <div className="sheerly-item-media" data-variant="icon"><InboxIcon /></div>
          <div className="sheerly-item-content">
            <div className="sheerly-item-title">Your profile has been verified.</div>
          </div>
        </div>
      </div>
    )
  },
}

const accordion: Component = {
  slug: 'accordion',
  name: 'Accordion',
  description: 'A stack of native details items with exclusive-open behaviour.',
  controls: [
    { key: 'open', label: 'First open', type: 'boolean' },
    { key: 'bordered', label: 'Bordered', type: 'boolean' },
    { key: 'disabled', label: 'Disable an item', type: 'boolean' },
  ],
  props: [
    { name: 'name', type: 'string', default: UNSET, desc: 'Shared name for exclusive open behaviour.' },
    { name: 'open', type: 'boolean', default: NONE, desc: 'Opens the item by default.' },
    { name: 'inert', type: 'boolean', default: NONE, desc: 'Disables pointer and keyboard activation (on the summary).' },
    { name: 'aria-disabled', type: '"true"', default: UNSET, desc: 'Disabled appearance only; use inert to prevent activation.' },
  ],
  render(s) {
    return (
      <div className={s.bordered ? 'sheerly-accordion-group w-80' : 'w-80'}>
        <details
          className="sheerly-accordion"
          name="faq"
          open={s.open}
          onToggle={(e) => { s.open = (e.currentTarget as HTMLDetailsElement).open }}
        >
          <summary>What are your shipping options?</summary>
          <div className="sheerly-accordion-content">
            <p>We offer standard, express, and overnight shipping.</p>
          </div>
        </details>
        <details className="sheerly-accordion" name="faq">
          <summary inert={s.disabled} aria-disabled={s.disabled ? 'true' : undefined}>What is your return policy?</summary>
          <div className="sheerly-accordion-content">
            <p>We accept returns within 30 days of purchase.</p>
          </div>
        </details>
      </div>
    )
  },
}

const empty: Component = {
  slug: 'empty',
  name: 'Empty',
  description: 'An empty state with media, title, description, and actions.',
  controls: [
    { key: 'title', label: 'Title', type: 'text', default: 'No Projects Yet' },
    {
      key: 'description',
      label: 'Description',
      type: 'text',
      default: "You haven't created any projects yet. Get started by creating your first project.",
    },
    {
      key: 'data-variant', label: 'Variant', type: 'select',
      options: [
        { label: 'Default', value: '' },
        { label: 'Outline', value: 'outline' },
      ],
    },
    {
      key: 'media', label: 'Media', type: 'select', default: 'icon',
      options: [
        { label: 'Icon', value: 'icon' },
        { label: 'None', value: 'none' },
      ],
    },
  ],
  props: [
    { name: 'data-variant', type: '"outline"', default: UNSET, desc: 'On .sheerly-empty: shows the 1px dashed border.' },
    { name: 'data-variant="icon"', type: '"icon"', default: UNSET, desc: 'On .sheerly-empty-media: renders a 32px muted icon tile.' },
  ],
  render(s) {
    return (
      <div className="sheerly-empty" data-variant={s['data-variant']}>
        <div className="sheerly-empty-header">
          {s.media === 'icon' && (
            <div className="sheerly-empty-media" data-variant="icon"><InboxIcon /></div>
          )}
          <h3 className="sheerly-empty-title">{s.title}</h3>
          <p className="sheerly-empty-description">{s.description}</p>
        </div>
        <div className="sheerly-empty-content">
          <button className="sheerly-button" type="button">Create Project</button>
          <button className="sheerly-button" type="button" data-variant="outline">Import Project</button>
        </div>
      </div>
    )
  },
}

const dialog: Component = {
  slug: 'dialog',
  name: 'Dialog',
  description: 'A modal dialog built on the native dialog element. Opened via the command/commandfor invoker API.',
  controls: [
    { key: 'title', label: 'Title', type: 'text', default: 'Edit Profile' },
    { key: 'destructive', label: 'Destructive', type: 'boolean' },
  ],
  props: [
    { name: 'command', type: '"show-modal" | "close"', default: NONE, desc: 'Invoker command on the trigger/close button.' },
    { name: 'commandfor', type: 'string', default: NONE, desc: 'id of the dialog the button controls.' },
  ],
  render(s) {
    return (
      <>
        <button className="sheerly-button" commandfor="$dialog" command="show-modal">{s.title}</button>
        <dialog className="sheerly-dialog" id="$dialog" closedby="any">
          <button className="sheerly-dialog-close" commandfor="$dialog" command="close" aria-label="Close" />
          <div className="sheerly-dialog-header">
            <h3 className="sheerly-dialog-title">{s.title}</h3>
            <p className="sheerly-dialog-description">Make changes here. Click save when you're done.</p>
          </div>
          <div className="sheerly-dialog-body">
            <form className="flex flex-col gap-4">
              <div className="grid gap-2">
                <label className="sheerly-label" htmlFor="dialog-name">Name</label>
                <input className="sheerly-input" id="dialog-name" type="text" defaultValue="Pedro Duarte" />
              </div>
              <div className="grid gap-2">
                <label className="sheerly-label" htmlFor="dialog-username">Username</label>
                <input className="sheerly-input" id="dialog-username" type="text" defaultValue="@peduarte" />
              </div>
            </form>
          </div>
          <div className="sheerly-dialog-footer">
            <button className="sheerly-button" data-variant="outline" commandfor="$dialog" command="close">Cancel</button>
            <button className="sheerly-button" data-variant={s.destructive ? 'destructive' : undefined} commandfor="$dialog" command="close">Confirm</button>
          </div>
        </dialog>
      </>
    )
  },
}

const sheet: Component = {
  slug: 'sheet',
  name: 'Sheet',
  description: 'A native dialog that slides in from an edge of the screen. Opened via the command/commandfor invoker API.',
  controls: [
    {
      key: 'data-side', label: 'Side', type: 'select', default: 'right',
      options: [
        { label: 'Right', value: 'right' },
        { label: 'Left', value: 'left' },
        { label: 'Top', value: 'top' },
        { label: 'Bottom', value: 'bottom' },
      ],
    },
  ],
  props: [
    { name: 'data-side', type: '"right" | "left" | "top" | "bottom"', default: '"right"', desc: 'Edge the sheet slides in from.' },
    { name: 'command', type: '"show-modal" | "close"', default: NONE, desc: 'Invoker command on the trigger/close button.' },
    { name: 'commandfor', type: 'string', default: NONE, desc: 'id of the dialog the button controls.' },
  ],
  render(s) {
    return (
      <>
        <button className="sheerly-button" data-variant="outline" commandfor="$sheet" command="show-modal">Open</button>
        <dialog className="sheerly-sheet" id="$sheet" data-side={s['data-side']} closedby="any">
          <button className="sheerly-sheet-close" commandfor="$sheet" command="close" aria-label="Close" />
          <div className="sheerly-sheet-header">
            <h3 className="sheerly-sheet-title">Edit profile</h3>
            <p className="sheerly-sheet-description">Make changes to your profile here. Click save when you're done.</p>
          </div>
          <div className="sheerly-sheet-body">
            <div className="grid gap-6">
              <div className="grid gap-3">
                <label className="sheerly-label" htmlFor="sheet-name">Name</label>
                <input className="sheerly-input" id="sheet-name" type="text" defaultValue="Pedro Duarte" />
              </div>
              <div className="grid gap-3">
                <label className="sheerly-label" htmlFor="sheet-username">Username</label>
                <input className="sheerly-input" id="sheet-username" type="text" defaultValue="@peduarte" />
              </div>
            </div>
          </div>
          <div className="sheerly-sheet-footer">
            <button className="sheerly-button">Save changes</button>
            <button className="sheerly-button" data-variant="outline" commandfor="$sheet" command="close">Close</button>
          </div>
        </dialog>
      </>
    )
  },
}

const table: Component = {
  slug: 'table',
  name: 'Table',
  description: 'A semantic data table with an optional scroll container.',
  controls: [{ key: 'footer', label: 'Total row', type: 'boolean' }],
  props: [
    { name: 'data-state', type: '"selected"', default: UNSET, desc: 'On a tr to highlight it.' },
  ],
  render(s) {
    return (
      <div className="sheerly-table-container max-w-130">
        <table className="sheerly-table">
          <thead>
            <tr>
              <th>Invoice</th>
              <th>Status</th>
              <th className="text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-medium">INV001</td>
              <td>Paid</td>
              <td className="text-right">$250.00</td>
            </tr>
            <tr>
              <td className="font-medium">INV002</td>
              <td>Pending</td>
              <td className="text-right">$150.00</td>
            </tr>
          </tbody>
          {s.footer && (
            <tfoot>
              <tr>
                <td colSpan={2}>Total</td>
                <td className="text-right font-medium">$400.00</td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    )
  },
}

const skeleton: Component = {
  slug: 'skeleton',
  name: 'Skeleton',
  description: 'A pulsing placeholder for loading content.',
  controls: [
    {
      key: 'shape', label: 'Shape', type: 'select', default: 'card',
      options: [
        { label: 'Card', value: 'card' },
        { label: 'Line', value: 'line' },
        { label: 'Circle', value: 'circle' },
      ],
    },
  ],
  props: [{ name: 'style', type: 'Inline', default: NONE, desc: 'Set width / height / border-radius inline.' }],
  render(s) {
    if (s.shape === 'line') return <div className="sheerly-skeleton h-[14px] w-[240px]" />
    if (s.shape === 'circle') return <div className="sheerly-skeleton h-12 w-12 rounded-full" />
    return (
      <div className="flex items-center gap-4">
        <div className="sheerly-skeleton h-10 w-10 rounded-full" />
        <div className="flex flex-col gap-2">
          <div className="sheerly-skeleton h-[14px] w-[200px]" />
          <div className="sheerly-skeleton h-[14px] w-[140px]" />
        </div>
      </div>
    )
  },
}

const scrollbar: Component = {
  slug: 'scrollbar',
  name: 'Scrollbar',
  description: 'A scroll container with a thin, theme-tinted scrollbar (matching the select picker).',
  controls: [
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'vertical',
      options: [
        { label: 'Vertical', value: 'vertical' },
        { label: 'Horizontal', value: 'horizontal' },
      ],
    },
  ],
  props: [
    { name: 'data-orientation', type: '"vertical" | "horizontal"', default: '"vertical"', desc: 'Applies the matching overflow (vertical/horizontal) so the class is enough.' },
    { name: 'style', type: 'Inline', default: NONE, desc: 'Set max-height / max-width (and overflow if not using data-orientation) inline.' },
  ],
  render(s) {
    const horizontal = s['data-orientation'] === 'horizontal'
    if (horizontal) {
      return (
        <div
          className="sheerly-scrollbar w-70 rounded-lg border border-[var(--sheerly-border)] p-3"
          data-orientation="horizontal"
        >
          <div className="flex gap-3">
            {Array.from({ length: 12 }, (_, i) => (
              <div
                key={i}
                className="flex h-16 w-24 shrink-0 items-center justify-center rounded-md bg-[var(--sheerly-muted)] text-sm"
              >
                Item {i + 1}
              </div>
            ))}
          </div>
        </div>
      )
    }
    return (
      <div
        className="sheerly-scrollbar w-70 max-h-40 rounded-lg border border-[var(--sheerly-border)] p-3"
        data-orientation="vertical"
      >
        <div className="flex flex-col gap-2 text-sm">
          {Array.from({ length: 16 }, (_, i) => (
            <div key={i} className="rounded-md bg-[var(--sheerly-muted)] px-3 py-2">
              Row {i + 1}
            </div>
          ))}
        </div>
      </div>
    )
  },
}

const radio: Component = {
  slug: 'radio',
  name: 'Radio',
  description: 'A group of mutually-exclusive radio buttons.',
  controls: [
    {
      key: 'value', label: 'Selected', type: 'select', default: 'free',
      options: [
        { label: 'Free', value: 'free' },
        { label: 'Pro', value: 'pro' },
        { label: 'Enterprise', value: 'ent' },
      ],
    },
    { key: 'disabled', label: 'Disable last', type: 'boolean' },
  ],
  props: [
    { name: 'name', type: 'string', default: UNSET, desc: 'Shared name groups the radios.' },
    { name: 'checked', type: 'boolean', default: NONE, desc: 'Selected option.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables an option.' },
  ],
  render(s) {
    const selected = s.value || 'free'
    const opts: [string, string][] = [['free', 'Free'], ['pro', 'Pro'], ['ent', 'Enterprise']]
    return (
      <div className="sheerly-radio-group">
        {opts.map(([id, txt]) => (
          <div className="flex items-center gap-2" key={id}>
            <input
              className="sheerly-radio"
              type="radio"
              name="plan"
              id={id}
              value={id}
              checked={selected === id}
              onChange={() => { s.value = id }}
              disabled={id === 'ent' && s.disabled}
            />
            <label className="sheerly-label" htmlFor={id}>{txt}</label>
          </div>
        ))}
      </div>
    )
  },
}

const pagination: Component = {
  slug: 'pagination',
  name: 'Pagination',
  description: 'Page navigation with previous / next links and an ellipsis.',
  controls: [
    {
      key: 'page', label: 'Current page', type: 'select', default: '2',
      options: [
        { label: '1', value: '1' },
        { label: '2', value: '2' },
        { label: '3', value: '3' },
        { label: '4', value: '4' },
        { label: '5', value: '5' },
      ],
    },
    { key: 'icons-only', label: 'Icons only', type: 'boolean' },
  ],
  props: [
    { name: 'aria-current', type: '"page"', default: UNSET, desc: 'Marks the active page link.' },
    { name: 'data-role', type: '"previous" | "next"', default: UNSET, desc: 'Adds the leading/trailing chevron on prev/next links.' },
    { name: 'aria-disabled', type: '"true"', default: UNSET, desc: 'Disables a link (e.g. at the first/last page).' },
  ],
  render(s) {
    const page = Number(s.page) || 2
    const total = 5
    const iconsOnly = s['icons-only']
    return (
      <nav className="sheerly-pagination" role="navigation" aria-label="pagination">
        <ul className="sheerly-pagination-content">
          <li className="sheerly-pagination-item">
            <a
              className="sheerly-pagination-link"
              data-role="previous"
              href="#"
              aria-label="Go to previous page"
              aria-disabled={page <= 1 ? 'true' : undefined}
              onClick={(e) => { e.preventDefault(); if (page > 1) s.page = String(page - 1) }}
            >
              {iconsOnly ? '' : 'Previous'}
            </a>
          </li>
          {!iconsOnly && Array.from({ length: total }, (_, i) => i + 1).map((n) => (
            <li className="sheerly-pagination-item" key={n}>
              <a
                className="sheerly-pagination-link"
                href="#"
                aria-current={n === page ? 'page' : undefined}
                onClick={(e) => { e.preventDefault(); s.page = String(n) }}
              >
                {n}
              </a>
            </li>
          ))}
          {!iconsOnly && (
            <li className="sheerly-pagination-item">
              <span className="sheerly-pagination-ellipsis" aria-hidden="true">&hellip;</span>
            </li>
          )}
          <li className="sheerly-pagination-item">
            <a
              className="sheerly-pagination-link"
              data-role="next"
              href="#"
              aria-label="Go to next page"
              aria-disabled={page >= total ? 'true' : undefined}
              onClick={(e) => { e.preventDefault(); if (page < total) s.page = String(page + 1) }}
            >
              {iconsOnly ? '' : 'Next'}
            </a>
          </li>
        </ul>
      </nav>
    )
  },
}

const breadcrumb: Component = {
  slug: 'breadcrumb',
  name: 'Breadcrumb',
  description: 'Displays the path to the current resource using a hierarchy of links.',
  controls: [
    {
      key: 'separator', label: 'Separator', type: 'select', default: 'chevron',
      options: [
        { label: 'Chevron', value: 'chevron' },
        { label: 'Slash', value: 'slash' },
        { label: 'Dot', value: 'dot' },
      ],
    },
    { key: 'ellipsis', label: 'Collapsed (ellipsis)', type: 'boolean' },
  ],
  props: [
    { name: 'aria-current', type: '"page"', default: UNSET, desc: 'Marks the current page on .sheerly-breadcrumb-page.' },
    { name: 'aria-disabled', type: '"true"', default: UNSET, desc: 'Makes the current page non-interactive.' },
    { name: 'children', type: 'ReactNode', default: NONE, desc: 'Custom separator glyph; when empty a chevron is embedded via CSS.' },
  ],
  render(s) {
    const sep = s.separator || 'chevron'
    const glyph = sep === 'slash' ? '/' : sep === 'dot' ? '\u00B7' : ''
    const separator = (
      <li className="sheerly-breadcrumb-separator" role="presentation" aria-hidden="true">
        {glyph}
      </li>
    )
    return (
      <nav className="sheerly-breadcrumb" aria-label="breadcrumb">
        <ol className="sheerly-breadcrumb-list">
          <li className="sheerly-breadcrumb-item">
            <a className="sheerly-breadcrumb-link" href="#" onClick={(e) => e.preventDefault()}>Home</a>
          </li>
          {separator}
          {s.ellipsis && (
            <>
              <li className="sheerly-breadcrumb-item">
                <span className="sheerly-dropdown-menu">
                  <button
                    className="sheerly-breadcrumb-ellipsis"
                    commandfor="$crumb-menu"
                    command="toggle-popover"
                    aria-haspopup="menu"
                    aria-label="Toggle menu"
                  />
                  <div className="sheerly-dropdown-menu-content" id="$crumb-menu" popover="" role="menu">
                    <button className="sheerly-dropdown-menu-item" role="menuitem" commandfor="$crumb-menu" command="hide-popover">Documentation</button>
                    <button className="sheerly-dropdown-menu-item" role="menuitem" commandfor="$crumb-menu" command="hide-popover">Themes</button>
                    <button className="sheerly-dropdown-menu-item" role="menuitem" commandfor="$crumb-menu" command="hide-popover">GitHub</button>
                  </div>
                </span>
              </li>
              {separator}
            </>
          )}
          <li className="sheerly-breadcrumb-item">
            <a className="sheerly-breadcrumb-link" href="#" onClick={(e) => e.preventDefault()}>Components</a>
          </li>
          {separator}
          <li className="sheerly-breadcrumb-item">
            <span className="sheerly-breadcrumb-page" role="link" aria-disabled="true" aria-current="page">Breadcrumb</span>
          </li>
        </ol>
      </nav>
    )
  },
}

const toggle: Component = {
  slug: 'toggle',
  name: 'Toggle',
  description: 'A two-state (on / off) button. State lives in a nested checkbox, so it toggles with no JS — the label reflects :checked via :has(:checked).',
  controls: [
    { key: 'label', label: 'Label', type: 'text', default: 'Italic' },
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Outline', value: 'outline' },
      ],
    },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'SM', value: 'sm' },
        { label: 'Default', value: 'default' },
        { label: 'LG', value: 'lg' },
      ],
    },
    { key: 'icon', label: 'Leading icon', type: 'boolean' },
    { key: 'checked', label: 'Pressed', type: 'boolean' },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'data-variant', type: '"default" | "outline"', default: '"default"', desc: 'Visual style.' },
    { name: 'data-size', type: '"sm" | "default" | "lg"', default: '"default"', desc: 'sm (28px), default (32px), lg (36px).' },
    { name: 'checked', type: 'boolean', default: NONE, desc: 'Pressed state — on the nested <input type="checkbox">.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the toggle.' },
  ],
  render(s) {
    return (
      <div focusgroup="toolbar wrap" aria-label="Text formatting" className="flex gap-2">
        <label
          className="sheerly-toggle"
          data-variant={s['data-variant']}
          data-size={s['data-size']}
        >
          <input
            type="checkbox"
            checked={s.checked}
            onChange={(e) => { s.checked = e.target.checked }}
            disabled={s.disabled}
          />
          {s.icon && <ItalicIcon data-icon="inline-start" />}
          {s.label}
        </label>
        <label
          className="sheerly-toggle"
          data-variant={s['data-variant']}
          data-size={s['data-size']}
        >
          <input type="checkbox" />
          Bold
        </label>
        <label
          className="sheerly-toggle"
          data-variant={s['data-variant']}
          data-size={s['data-size']}
        >
          <input type="checkbox" />
          Underline
        </label>
      </div>
    )
  },
}

const typography: Component = {
  slug: 'typography',
  name: 'Typography',
  description: 'A prose wrapper. Unlike shadcn (per-element utility classes), Sheerly styles every child element (h1–h4, p, a, blockquote, ul/ol, li, code, table, …) via one .sheerly-typography class.',
  controls: [
    { key: 'title', label: 'Title', type: 'text', default: 'The Joke Tax' },
    { key: 'lead', label: 'Lead text', type: 'text', default: 'Once upon a time, in a far-off land, there was a very lazy king.' },
  ],
  props: [
    { name: 'data-variant', type: '"lead" | "large" | "muted"', default: UNSET, desc: 'Optional text emphasis on a child element (lead / large / muted).' },
  ],
  render(s) {
    return (
      <div className="sheerly-typography">
        <h1>{s.title}</h1>
        <p data-variant="lead">{s.lead}</p>
        <h2>The King's Plan</h2>
        <p>
          The king thought long and hard, and finally came up with{' '}
          <a href="#">a brilliant plan</a>: he would tax the jokes in the kingdom.
        </p>
        <blockquote>
          "After all," he said, "everyone enjoys a good joke, so it's only fair
          that they should pay for the privilege."
        </blockquote>
        <h3>The Joke Tax</h3>
        <p>The king's subjects were not amused. They grumbled and complained:</p>
        <ul>
          <li>1st level of puns: 5 gold coins</li>
          <li>2nd level of jokes: 10 gold coins</li>
          <li>3rd level of one-liners: 20 gold coins</li>
        </ul>
        <p>
          People stopped telling jokes. Try some <code>@sheerly/typography</code>{' '}
          instead.
        </p>
        <table>
          <thead>
            <tr>
              <th>King's Treasury</th>
              <th>People's happiness</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Empty</td>
              <td>Overflowing</td>
            </tr>
            <tr>
              <td>Full</td>
              <td>Ecstatic</td>
            </tr>
          </tbody>
        </table>
        <p data-variant="muted">The moral: never underestimate a good laugh.</p>
      </div>
    )
  },
}

// Every component is a named export. The docs collect them with
// `import * as registry` — so adding one below auto-surfaces it in the UI.
const collapsible: Component = {
  slug: 'collapsible',
  name: 'Collapsible',
  description: 'A single expand/collapse panel on native details/summary — behavior only; trigger and content styling are up to you (for a styled version, see Accordion).',
  controls: [
    { key: 'trigger', label: 'Trigger', type: 'text', default: 'Can I use this in my project?' },
    {
      key: 'content',
      label: 'Content',
      type: 'text',
      default: 'Yes. Free to use for personal and commercial projects. No attribution required.',
    },
    { key: 'open', label: 'Open', type: 'boolean' },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'open', type: 'boolean', default: NONE, desc: 'Opens the panel by default.' },
    { name: 'inert', type: 'boolean', default: NONE, desc: 'Disables pointer and keyboard activation (on the summary).' },
    { name: 'aria-disabled', type: '"true"', default: UNSET, desc: 'Disabled appearance only; use inert to prevent activation.' },
  ],
  render(s) {
    return (
      <details
        className="sheerly-collapsible w-80"
        open={s.open}
        onToggle={(e) => { s.open = (e.currentTarget as HTMLDetailsElement).open }}
      >
        <summary className="sheerly-collapsible-trigger flex items-center justify-between gap-4 py-2.5 text-sm font-medium" inert={s.disabled} aria-disabled={s.disabled ? 'true' : undefined}>
          {s.trigger}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 text-(--sheerly-muted-foreground)"><path d="m7 15 5 5 5-5" /><path d="m7 9 5-5 5 5" /></svg>
        </summary>
        <div className="sheerly-collapsible-content text-sm text-(--sheerly-muted-foreground)">
          <p>{s.content}</p>
        </div>
      </details>
    )
  },
}

const field: Component = {
  slug: 'field',
  name: 'Field',
  description:
    'A composable form field: label, control, description, and error text — vertical, horizontal, or responsive.',
  controls: [
    { key: 'label', label: 'Label', type: 'text', default: 'Email' },
    { key: 'description', label: 'Description', type: 'text', default: 'We’ll never share your email.' },
    { key: 'error', label: 'Error text', type: 'text', default: 'Enter a valid email address.' },
    { key: 'value', label: 'Value', type: 'text' },
    {
      key: 'data-orientation', label: 'Orientation', type: 'select',
      options: [
        { label: 'Vertical', value: '' },
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Responsive', value: 'responsive' },
      ],
    },
    ariaInvalidControl,
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'data-orientation', type: '"horizontal" | "responsive"', default: UNSET, desc: 'On .sheerly-field. Vertical is the default; responsive turns horizontal once the field group is ≥ 28rem wide.' },
    { name: 'data-invalid', type: '"true"', default: UNSET, desc: 'On .sheerly-field: tints the label destructive.' },
    { name: 'data-disabled', type: '"true"', default: UNSET, desc: 'On .sheerly-field: mutes the label and title.' },
    { name: 'aria-invalid', type: '"true" | "false"', default: UNSET, desc: 'On the control: error ring; also tints the field label.' },
    { name: 'role', type: '"group" | "alert"', default: UNSET, desc: '"group" on .sheerly-field, "alert" on .sheerly-field-error; the React wrappers set both for you.' },
    { name: 'data-variant', type: '"label"', default: UNSET, desc: 'On .sheerly-field-legend: shrinks the legend to label size.' },
  ],
  render(s) {
    const invalid = s['aria-invalid'] === 'true'
    // Horizontal and responsive share the content-column structure
    const sideBySide = s['data-orientation'] === 'horizontal' || s['data-orientation'] === 'responsive'
    // Responsive flips at a 28rem container — give it the full canvas width
    const responsive = s['data-orientation'] === 'responsive'
    const control = (
      <input
        className="sheerly-input"
        id="field-demo"
        type="email"
        value={s.value}
        onChange={(e) => { s.value = e.target.value }}
        placeholder="m@example.com"
        aria-invalid={s['aria-invalid']}
        disabled={s.disabled}
      />
    )
    return (
      <div className={responsive ? 'sheerly-field-group w-full' : 'sheerly-field-group w-70'}>
        <div
          className="sheerly-field"
          role="group"
          data-orientation={s['data-orientation']}
          data-invalid={invalid ? 'true' : undefined}
        >
          {sideBySide ? (
            <>
              <div className="sheerly-field-content">
                <label className="sheerly-field-label" htmlFor="field-demo">{s.label}</label>
                <p className="sheerly-field-description">{s.description}</p>
              </div>
              {control}
            </>
          ) : (
            <>
              <label className="sheerly-field-label" htmlFor="field-demo">{s.label}</label>
              {control}
              <p className="sheerly-field-description">{s.description}</p>
            </>
          )}
          {invalid && <p className="sheerly-field-error" role="alert">{s.error}</p>}
        </div>
        <div className="sheerly-field-separator"><span className="sheerly-field-separator-content">Notifications</span></div>
        <fieldset className="sheerly-field-set">
          <legend className="sheerly-field-legend" data-variant="label">Email preferences</legend>
          <div className="sheerly-field" role="group" data-orientation="horizontal">
            <input className="sheerly-checkbox" type="checkbox" id="field-demo-updates" defaultChecked />
            <div className="sheerly-field-content">
              <label className="sheerly-field-label" htmlFor="field-demo-updates">Product updates</label>
              <p className="sheerly-field-description">New features and fixes.</p>
            </div>
          </div>
          <div className="sheerly-field" role="group">
            <p className="sheerly-field-title">Digest frequency</p>
            <div className="sheerly-radio-group">
              <label className="flex items-center gap-2 text-sm">
                <input className="sheerly-radio" type="radio" name="field-demo-digest" defaultChecked />Daily
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input className="sheerly-radio" type="radio" name="field-demo-digest" />Weekly
              </label>
            </div>
          </div>
        </fieldset>
      </div>
    )
  },
}

const toggleGroup: Component = {
  slug: 'toggle-group',
  name: 'Toggle Group',
  description:
    'A row (or column) of two-state toggle items. Single mode uses radios sharing one name (exclusivity is native); multiple mode uses checkboxes. data-spacing="0" fuses items into a connected bar.',
  controls: [
    {
      key: 'mode', label: 'Mode', type: 'select', default: 'multiple',
      options: [
        { label: 'Multiple (checkboxes)', value: 'multiple' },
        { label: 'Single (radios)', value: 'single' },
      ],
    },
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'outline',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Outline', value: 'outline' },
      ],
    },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'SM', value: 'sm' },
        { label: 'Default', value: 'default' },
        { label: 'LG', value: 'lg' },
      ],
    },
    {
      key: 'data-spacing', label: 'Spacing', type: 'select', default: '2',
      options: [
        { label: '2 (default)', value: '2' },
        { label: '1', value: '1' },
        { label: '0 (connected)', value: '0' },
      ],
    },
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical', value: 'vertical' },
      ],
    },
    { key: 'bold', label: 'Bold pressed (multiple)', type: 'boolean' },
    { key: 'italic', label: 'Italic pressed (multiple)', type: 'boolean' },
    { key: 'underline', label: 'Underline pressed (multiple)', type: 'boolean' },
    {
      key: 'selected', label: 'Selected (single)', type: 'select', default: 'center',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
        { label: 'Right', value: 'right' },
      ],
    },
    { key: 'disabled', label: 'Middle item disabled', type: 'boolean' },
  ],
  props: [
    { name: 'data-variant', type: '"default" | "outline"', default: '"default"', desc: 'Item style; set on the group (flows to items).' },
    { name: 'data-size', type: '"sm" | "default" | "lg"', default: '"default"', desc: 'Item size — sm (28px), default (32px), lg (36px); on the group or per item.' },
    { name: 'data-spacing', type: 'number', default: '2', desc: 'Item gap in --sheerly-spacing units; 0 fuses items into a connected bar (merged borders, outer radii only).' },
    { name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', desc: 'Stacking direction (on the group).' },
    { name: 'name', type: 'string', default: UNSET, desc: 'Shared name on the radio inputs — gives single-select exclusivity.' },
    { name: 'checked', type: 'boolean', default: NONE, desc: 'Pressed state — on each item’s nested radio/checkbox input.' },
    { name: 'aria-pressed', type: '"true"', default: UNSET, desc: 'Pressed alias of :checked.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'On the nested input; disables the item (aria-disabled="true" on the label works too).' },
    { name: 'aria-invalid', type: '"true"', default: UNSET, desc: 'Destructive border + ring on the item.' },
    { name: 'data-icon', type: '"inline-start" | "inline-end"', default: UNSET, desc: 'On an svg child: tightens the padding on that side.' },
  ],
  render(s) {
    if (s.mode === 'single') {
      return (
        <div
          className="sheerly-toggle-group"
          role="group"
          aria-label="Text alignment"
          data-variant={s['data-variant']}
          data-size={s['data-size']}
          data-spacing={s['data-spacing']}
          data-orientation={s['data-orientation']}
        >
          {(['left', 'center', 'right'] as const).map((v, i) => (
            <label key={v} className="sheerly-toggle-group-item">
              <input
                type="radio"
                name="tg-align"
                value={v}
                checked={s.selected === v}
                onChange={() => { s.selected = v }}
                disabled={s.disabled && i === 1}
              />
              {v[0].toUpperCase() + v.slice(1)}
            </label>
          ))}
        </div>
      )
    }
    return (
      <div
        className="sheerly-toggle-group"
        role="group"
        aria-label="Text formatting"
        data-variant={s['data-variant']}
        data-size={s['data-size']}
        data-spacing={s['data-spacing']}
        data-orientation={s['data-orientation']}
      >
        <label className="sheerly-toggle-group-item" aria-label="Toggle bold">
          <input
            type="checkbox"
            value="bold"
            checked={s.bold}
            onChange={(e) => { s.bold = e.target.checked }}
          />
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" /><path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" /></svg>
        </label>
        <label className="sheerly-toggle-group-item" aria-label="Toggle italic">
          <input
            type="checkbox"
            value="italic"
            checked={s.italic}
            onChange={(e) => { s.italic = e.target.checked }}
            disabled={s.disabled}
          />
          <ItalicIcon />
        </label>
        <label className="sheerly-toggle-group-item" aria-label="Toggle underline">
          <input
            type="checkbox"
            value="underline"
            checked={s.underline}
            onChange={(e) => { s.underline = e.target.checked }}
          />
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 4v6a6 6 0 0 0 12 0V4" /><line x1="4" x2="20" y1="20" y2="20" /></svg>
        </label>
      </div>
    )
  },
}

const inputGroup: Component = {
  slug: 'input-group',
  name: 'Input Group',
  description:
    'A bare input or textarea framed by addons — text, icons, kbd or buttons — on any side. The group owns the border and focus ring.',
  controls: [
    { key: 'value', label: 'Value', type: 'text', default: '' },
    { key: 'placeholder', label: 'Placeholder', type: 'text', default: 'example.com' },
    {
      key: 'data-align', label: 'Text addon align', type: 'select', default: 'inline-start',
      options: [
        { label: 'Inline start', value: 'inline-start' },
        { label: 'Inline end', value: 'inline-end' },
        { label: 'Block start', value: 'block-start' },
        { label: 'Block end', value: 'block-end' },
      ],
    },
    ariaInvalidControl,
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'data-align', type: '"inline-start" | "inline-end" | "block-start" | "block-end"', default: '"inline-start"', desc: 'Addon placement (on .sheerly-input-group-addon); block aligns stack the group into a column.' },
    { name: 'aria-invalid', type: '"true" | "false"', default: UNSET, desc: 'On the group (or a descendant): destructive border + ring.' },
    { name: 'data-disabled', type: '"true"', default: NONE, desc: 'On the group: dims and freezes it; a :disabled descendant does the same.' },
    { name: 'role', type: '"group"', default: UNSET, desc: 'On the group and addons; the React wrappers set it for you.' },
  ],
  render(s) {
    return (
      <div className="flex flex-col gap-6">
        <div className="sheerly-input-group w-75" role="group" aria-invalid={s['aria-invalid']}>
          <input
            className="sheerly-input-group-input"
            type="text"
            value={s.value}
            onChange={(e) => { s.value = e.target.value }}
            placeholder={s.placeholder}
            disabled={s.disabled}
          />
          <div className="sheerly-input-group-addon" role="group" data-align={s['data-align']}>
            <span className="sheerly-input-group-text">https://</span>
          </div>
          <div className="sheerly-input-group-addon" role="group" data-align="inline-end">
            <button className="sheerly-input-group-button" type="button">Go</button>
          </div>
        </div>
        <div className="sheerly-input-group w-75" role="group">
          <textarea className="sheerly-input-group-textarea" defaultValue="Sheerly makes forms easy." aria-label="Comment" />
          <div className="sheerly-input-group-addon" role="group" data-align="block-end">
            <span className="sheerly-input-group-text">Markdown supported</span>
            <kbd className="sheerly-kbd ml-auto">⌘↵</kbd>
          </div>
        </div>
      </div>
    )
  },
}

const sidebar: Component = {
  slug: 'sidebar',
  name: 'Sidebar',
  description:
    'An app-shell nav panel — header, scrollable groups of menu rows, footer — that collapses to a 3rem icon rail via a hidden checkbox, no JS.',
  controls: [
    { key: 'collapsed', label: 'Collapsed (icon rail)', type: 'boolean' },
    {
      key: 'data-size', label: 'Menu button size', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'SM', value: 'sm' },
        { label: 'LG', value: 'lg' },
      ],
    },
  ],
  props: [
    { name: 'checked', type: 'boolean', default: NONE, desc: 'On .sheerly-sidebar-toggle-state: collapses the panel to the icon rail.' },
    { name: 'data-side', type: '"left" | "right"', default: '"left"', desc: 'Panel border edge; right also expects the panel after the inset in DOM.' },
    { name: 'data-size', type: '"sm" | "default" | "lg"', default: '"default"', desc: 'On .sheerly-sidebar-menu-button: row height 28 / 32 / 48px.' },
    { name: 'data-variant', type: '"outline"', default: UNSET, desc: 'On .sheerly-sidebar-menu-button: bordered surface.' },
    { name: 'aria-current', type: '"page"', default: UNSET, desc: 'Marks the active menu row (data-active is the alias).' },
    { name: 'data-size', type: '"md" | "sm"', default: '"md"', desc: 'On .sheerly-sidebar-menu-sub-button: sub-row text size.' },
    { name: 'data-show-on-hover', type: 'boolean', default: NONE, desc: 'On .sheerly-sidebar-menu-action: reveals the action on row hover/focus only.' },
  ],
  render(s) {
    const size = s['data-size'] === 'default' ? undefined : s['data-size']
    return (
      <div
        className="sheerly-sidebar-wrapper"
        style={{
          minHeight: 0,
          height: 460,
          overflow: 'hidden',
          border: '1px solid var(--sheerly-border)',
          borderRadius: 'var(--sheerly-radius-lg)',
        }}
      >
        <input
          type="checkbox"
          className="sheerly-sidebar-toggle-state"
          id="sidebar-demo"
          checked={s.collapsed}
          onChange={(e) => { s.collapsed = e.target.checked }}
        />
        <aside className="sheerly-sidebar" style={{ height: '100%' }}>
          <div className="sheerly-sidebar-header">
            <ul className="sheerly-sidebar-menu">
              <li className="sheerly-sidebar-menu-item">
                <a className="sheerly-sidebar-menu-button" data-size="lg" href="#">
                  <InboxIcon />
                  <span>Acme Inc</span>
                </a>
              </li>
            </ul>
          </div>
          <div className="sheerly-sidebar-content">
            <div className="sheerly-sidebar-group">
              <p className="sheerly-sidebar-group-label">Platform</p>
              <div className="sheerly-sidebar-group-content">
                <ul className="sheerly-sidebar-menu">
                  <li className="sheerly-sidebar-menu-item">
                    <a className="sheerly-sidebar-menu-button" data-size={size} href="#" aria-current="page">
                      <InboxIcon />
                      <span>Playground</span>
                    </a>
                  </li>
                  <li className="sheerly-sidebar-menu-item">
                    <a className="sheerly-sidebar-menu-button" data-size={size} href="#">
                      <InboxIcon />
                      <span>Models</span>
                    </a>
                    <span className="sheerly-sidebar-menu-badge">6</span>
                  </li>
                  <li className="sheerly-sidebar-menu-item">
                    <a className="sheerly-sidebar-menu-button" data-size={size} href="#">
                      <InboxIcon />
                      <span>Documentation</span>
                    </a>
                    <button className="sheerly-sidebar-menu-action" data-show-on-hover aria-label="More" />
                  </li>
                  <li className="sheerly-sidebar-menu-item">
                    <a className="sheerly-sidebar-menu-button" data-size={size} href="#">
                      <InboxIcon />
                      <span>Settings</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="sheerly-sidebar-separator" role="separator" />
            <div className="sheerly-sidebar-group">
              <p className="sheerly-sidebar-group-label">Projects</p>
              <button className="sheerly-sidebar-group-action" aria-label="Add project" />
              <div className="sheerly-sidebar-group-content">
                <ul className="sheerly-sidebar-menu">
                  <li className="sheerly-sidebar-menu-item">
                    <a className="sheerly-sidebar-menu-button" data-size={size} href="#">
                      <InboxIcon />
                      <span>Design system</span>
                    </a>
                    <ul className="sheerly-sidebar-menu-sub">
                      <li className="sheerly-sidebar-menu-sub-item">
                        <a className="sheerly-sidebar-menu-sub-button" href="#">Components</a>
                      </li>
                      <li className="sheerly-sidebar-menu-sub-item">
                        <a className="sheerly-sidebar-menu-sub-button" href="#">Tokens</a>
                      </li>
                    </ul>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="sheerly-sidebar-footer">
            <ul className="sheerly-sidebar-menu">
              <li className="sheerly-sidebar-menu-item">
                <a className="sheerly-sidebar-menu-button" data-size={size} href="#">
                  <InboxIcon />
                  <span>Account</span>
                </a>
              </li>
            </ul>
          </div>
        </aside>
        <main className="sheerly-sidebar-inset">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'calc(var(--sheerly-spacing) * 2)',
              padding: 'calc(var(--sheerly-spacing) * 2)',
              borderBottom: '1px solid var(--sheerly-border)',
            }}
          >
            <label className="sheerly-sidebar-trigger" htmlFor="sidebar-demo" aria-label="Toggle sidebar" />
            <span style={{ fontSize: 14, fontWeight: 500 }}>Playground</span>
          </div>
          <div style={{ padding: 'calc(var(--sheerly-spacing) * 3)', fontSize: 12, color: 'var(--sheerly-muted-foreground)' }}>
            Main content. Toggle the icon rail with the panel button above.
          </div>
        </main>
      </div>
    )
  },
}

const alertDialog: Component = {
  slug: 'alert-dialog',
  name: 'Alert Dialog',
  description:
    'A modal confirmation that ignores Esc and outside clicks (closedby="none") — it closes only via its action/cancel buttons. Opened via the command/commandfor invoker API.',
  controls: [
    { key: 'title', label: 'Title', type: 'text', default: 'Are you absolutely sure?' },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'SM', value: 'sm' },
      ],
    },
    { key: 'destructive', label: 'Destructive', type: 'boolean' },
  ],
  props: [
    { name: 'closedby', type: '"none"', default: '"none"', desc: 'Required on the dialog: blocks Esc and outside-click close.' },
    { name: 'data-size', type: '"default" | "sm"', default: '"default"', desc: 'sm stays narrow (320px) with a centered header and a two-column footer.' },
    { name: 'command', type: '"show-modal" | "close"', default: NONE, desc: 'Invoker command on the trigger and the action/cancel buttons.' },
    { name: 'commandfor', type: 'string', default: NONE, desc: 'id of the dialog the button controls.' },
    { name: 'data-variant', type: '"destructive"', default: UNSET, desc: 'On .sheerly-alert-dialog-action for destructive confirmations.' },
  ],
  render(s) {
    return (
      <>
        <button
          className="sheerly-button"
          data-variant={s.destructive ? 'destructive' : 'outline'}
          commandfor="$alert-dialog"
          command="show-modal"
        >
          {s.destructive ? 'Delete account' : 'Show dialog'}
        </button>
        <dialog className="sheerly-alert-dialog" id="$alert-dialog" closedby="none" data-size={s['data-size']}>
          <div className="sheerly-alert-dialog-header">
            <h3 className="sheerly-alert-dialog-title">{s.title}</h3>
            <p className="sheerly-alert-dialog-description">
              This action cannot be undone. This will permanently delete your account and remove your data from our servers.
            </p>
          </div>
          <div className="sheerly-alert-dialog-footer">
            <button className="sheerly-button sheerly-alert-dialog-cancel" data-variant="outline" commandfor="$alert-dialog" command="close">Cancel</button>
            <button
              className="sheerly-button sheerly-alert-dialog-action"
              data-variant={s.destructive ? 'destructive' : undefined}
              commandfor="$alert-dialog"
              command="close"
            >
              {s.destructive ? 'Delete' : 'Continue'}
            </button>
          </div>
        </dialog>
      </>
    )
  },
}

const command: Component = {
  slug: 'command',
  name: 'Command',
  description:
    'A command palette: a search input over grouped, scrollable items. Static markup only — filtering is consumer-side: toggle hidden on items (a group with no visible items hides itself) and show the -empty part when nothing matches.',
  controls: [
    { key: 'query', label: 'Query (filters live)', type: 'text', default: '' },
    { key: 'checked', label: 'Checked item', type: 'boolean' },
    { key: 'disabled', label: 'Disable an item', type: 'boolean' },
  ],
  props: [
    { name: 'hidden', type: 'boolean', default: NONE, desc: 'On items you filter out; a group whose items are all hidden hides itself. Also toggles .sheerly-command-empty.' },
    { name: 'data-selected', type: '"true"', default: UNSET, desc: 'Selected item surface (alias aria-selected="true"); :hover / :focus-visible match it.' },
    { name: 'data-checked', type: '"true"', default: UNSET, desc: 'Trailing check glyph (alias aria-checked="true"); suppressed when the item has a shortcut.' },
    { name: 'aria-disabled', type: '"true"', default: UNSET, desc: 'Disables an item (alias of disabled / data-disabled="true").' },
    { name: 'closedby', type: '"any"', default: UNSET, desc: 'On the dialog: Esc + backdrop-click close.' },
  ],
  render(s) {
    const q = String(s.query || '').trim().toLowerCase()
    const show = (label: string) => !q || label.toLowerCase().includes(q)
    const suggestions = ['Calendar', 'Search Emoji', 'Calculator']
    const settings = [
      { label: 'Profile', shortcut: '⌘P' },
      { label: 'Billing', shortcut: '⌘B' },
      { label: 'Settings', shortcut: '⌘S' },
    ]
    const visSugg = suggestions.filter(show)
    const visSet = settings.filter((i) => show(i.label))
    return (
      <>
        <button className="sheerly-button" data-variant="outline" commandfor="$command" command="show-modal">Open command palette</button>
        <dialog className="sheerly-command-dialog" id="$command" closedby="any" aria-label="Command palette">
          <div className="sheerly-command">
            <div className="sheerly-command-input-wrapper">
              <input
                className="sheerly-command-input"
                placeholder="Type a command or search…"
                value={s.query}
                onChange={(e) => { s.query = e.target.value }}
              />
            </div>
            <div className="sheerly-command-list">
              <div className="sheerly-command-empty" hidden={visSugg.length + visSet.length > 0}>
                No results found.
              </div>
              <div className="sheerly-command-group">
                <div className="sheerly-command-group-heading">Suggestions</div>
                {suggestions.map((label, i) => (
                  <div
                    key={label}
                    className="sheerly-command-item"
                    hidden={!show(label)}
                    data-selected={i === 0 ? 'true' : undefined}
                    data-checked={label === 'Calendar' && s.checked ? 'true' : undefined}
                  >
                    {label}
                  </div>
                ))}
              </div>
              {visSugg.length > 0 && visSet.length > 0 && <div className="sheerly-command-separator" role="separator" />}
              <div className="sheerly-command-group">
                <div className="sheerly-command-group-heading">Settings</div>
                {settings.map((i) => (
                  <div
                    key={i.label}
                    className="sheerly-command-item"
                    hidden={!show(i.label)}
                    aria-disabled={i.label === 'Settings' && s.disabled ? 'true' : undefined}
                  >
                    {i.label}
                    <span className="sheerly-command-shortcut">{i.shortcut}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </dialog>
      </>
    )
  },
}

export {
  button, buttonGroup, badge, alert, card, item, empty, checkbox, dialog, alertDialog, dropdownMenu, command, accordion, collapsible,
  separator, input, inputGroup, label, field,
  kbd, progress, radio, scrollbar, select, skeleton, slider, spinner, switchComp, table,
  tabs, textarea, tooltip, avatar, popover, hoverCard, sheet, sidebar, pagination, breadcrumb, toggle, toggleGroup,
  carousel, typography,
}
