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
// Model: components are pure HTML/CSS. All state values are STRINGS (HTML has
// no other type). A key being *present* in state means the attribute is set;
// value "" renders as a bare attribute (HTML: empty value == no value). A key
// being *absent* means the attribute is omitted. A "boolean" control therefore
// toggles between "" (present) and absent.
//
// A prop is a plain HTML attribute unless its name starts with "--", in which
// case it is a CSS custom property applied via inline style.

import type { CSSProperties, ReactNode } from 'react'

export type ControlType = 'select' | 'boolean' | 'text'

export interface Control {
  key: string
  label: string
  type: ControlType
  options?: { label: string; value: string }[]
  /** Default is a string, or absent (undefined) — never a JS boolean. */
  default?: string
}

export interface PropRow {
  /** HTML attribute, or a CSS custom property when it starts with "--". */
  name: string
  /**
   * Documentation hint only — HTML values are always strings at runtime.
   * Use the JS constructor (String, Number, Boolean) for the common types,
   * or a plain string label for anything else (e.g. "Method", "Class").
   */
  type: StringConstructor | NumberConstructor | BooleanConstructor | string
  default: string
  desc: string
}

/** All values are strings. A key present == attribute set; absent == omitted. */
export type State = Record<string, string>

export interface Component {
  slug: string
  name: string
  description: string
  controls: Control[]
  props: PropRow[]
  render: (s: State) => ReactNode
}

export function initialState(c: Component): State {
  const s: State = {}
  for (const ctl of c.controls) {
    if (ctl.default !== undefined) s[ctl.key] = ctl.default
  }
  return s
}

// ---------- render helpers ----------

// Empty-string default shown in the props table (HTML has no nil).
const EMPTY = '""'

/** True when a boolean-style key is present (on). */
export const on = (s: State, key: string): boolean => key in s

/**
 * Attribute value for JSX: returns the string if the key is present (so ""
 * renders as a bare attribute), or undefined to omit it. Pass `implicitDefault`
 * to also omit the attribute when it equals that value (e.g. data-size="default"
 * renders nothing). The suppressed value is scoped per call, not global.
 */
const attr = (s: State, key: string, implicitDefault?: string): string | undefined => {
  if (!(key in s)) return undefined
  const v = s[key]
  if (implicitDefault !== undefined && v === implicitDefault) return undefined
  return v
}

/**
 * Merge "--*" custom-property props from state into a style object. A key is
 * skipped when it's absent, empty, or equal to its implicit default in
 * `defaults` (so the default value adds no inline style).
 */
const cssVars = (
  s: State,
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

const IconPlus = () => (
  <svg data-icon="inline-start" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
)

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
      key: 'data-rounded', label: 'Shape', type: 'select', default: 'square',
      options: [
        { label: 'Square', value: 'square' },
        { label: 'Rounded', value: 'full' },
      ],
    },
    { key: 'icon', label: 'Leading icon', type: 'boolean' },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'label', type: String, default: EMPTY, desc: 'Button text. Also accepts child content.' },
    { name: 'data-variant', type: String, default: '"primary"', desc: 'primary, secondary, muted, ghost, outline, destructive, link.' },
    { name: 'data-size', type: String, default: '"default"', desc: 'xs (24px), sm (28px), default (32px), lg (36px).' },
    { name: 'data-rounded', type: String, default: EMPTY, desc: '"full" for a pill shape.' },
    { name: 'disabled', type: Boolean, default: EMPTY, desc: 'Disables the element.' },
  ],
  render(s) {
    return (
      <button
        className="sheerly-button"
        data-variant={attr(s, 'data-variant', 'primary')}
        data-size={attr(s, 'data-size', 'default')}
        data-rounded={attr(s, 'data-rounded', 'square')}
        disabled={on(s, 'disabled')}
      >
        {on(s, 'icon') ? <IconPlus /> : null}
        {s.label ?? ''}
      </button>
    )
  },
}

const input: Component = {
  slug: 'input',
  name: 'Input',
  description: 'A single-line text field in three sizes, with error and disabled states.',
  controls: [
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
    { key: 'aria-invalid', label: 'Invalid', type: 'boolean' },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'type', type: String, default: '"text"', desc: 'Native input type.' },
    { name: 'placeholder', type: String, default: EMPTY, desc: 'Placeholder text.' },
    { name: 'data-size', type: String, default: '"default"', desc: 'sm (28px), default (32px), lg (36px).' },
    { name: 'aria-invalid', type: Boolean, default: EMPTY, desc: 'Shows the destructive error ring.' },
    { name: 'disabled', type: Boolean, default: EMPTY, desc: 'Disables the field.' },
  ],
  render(s) {
    return (
      <input
        className="sheerly-input"
        type={s.type ?? 'text'}
        placeholder={s.placeholder ?? ''}
        data-size={attr(s, 'data-size', 'default')}
        aria-invalid={on(s, 'aria-invalid') ? 'true' : undefined}
        disabled={on(s, 'disabled')}
        style={{ width: 260 }}
        readOnly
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
        { label: 'Success', value: 'success' },
        { label: 'Warning', value: 'warning' },
        { label: 'Error', value: 'error' },
        { label: 'Blue', value: 'blue' },
      ],
    },
  ],
  props: [
    { name: 'label', type: String, default: EMPTY, desc: 'Badge text.' },
    { name: 'data-variant', type: String, default: '"default"', desc: 'default, secondary, destructive, outline, ghost, success, warning, error, blue.' },
  ],
  render(s) {
    return (
      <span className="sheerly-badge" data-variant={attr(s, 'data-variant', 'default')}>
        {s.label ?? ''}
      </span>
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
    { key: 'checked', label: 'Checked', type: 'boolean', default: '' },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'checked', type: Boolean, default: EMPTY, desc: 'On/off state.' },
    { name: 'data-size', type: String, default: '"default"', desc: 'default or sm.' },
    { name: 'disabled', type: Boolean, default: EMPTY, desc: 'Disables the switch.' },
  ],
  render(s) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <input
          className="sheerly-switch"
          type="checkbox"
          role="switch"
          id="sw"
          data-size={attr(s, 'data-size', 'default')}
          checked={on(s, 'checked')}
          disabled={on(s, 'disabled')}
          readOnly
        />
        <label className="sheerly-label" htmlFor="sw">{s.label ?? ''}</label>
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
  ],
  props: [
    { name: 'data-size', type: String, default: '"default"', desc: 'sm (24px), default (32px), lg (40px), xl (56px).' },
    { name: 'img', type: String, default: EMPTY, desc: 'Avatar image URL.' },
    { name: 'fallback', type: String, default: EMPTY, desc: 'Initials shown when no image.' },
  ],
  render(s) {
    return (
      <div className="sheerly-avatar" data-size={attr(s, 'data-size', 'default')}>
        {s.kind === 'fallback'
          ? <span className="sheerly-avatar-fallback">{s.initials ?? ''}</span>
          : <img src="https://github.com/shadcn.png" alt="avatar" />}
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
  ],
  props: [
    { name: 'value', type: Number, default: EMPTY, desc: 'Current value (0-max).' },
    { name: 'data-variant', type: String, default: '"default"', desc: 'default, blue, success, error, warning.' },
    { name: 'data-size', type: String, default: '"default"', desc: 'sm (4px), default (8px), lg (12px).' },
  ],
  render(s) {
    return (
      <progress
        className="sheerly-progress"
        data-variant={attr(s, 'data-variant', 'default')}
        data-size={attr(s, 'data-size', 'default')}
        value={Number(s.value ?? '0') || 0}
        max={100}
        style={{ width: 280 }}
      />
    )
  },
}

const spinner: Component = {
  slug: 'spinner',
  name: 'Spinner',
  description: 'An animated loading spinner in four sizes.',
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
  props: [{ name: 'data-size', type: String, default: '"default"', desc: 'sm, default, md, lg.' }],
  render(s) {
    return (
      <svg className="sheerly-spinner" data-size={attr(s, 'data-size', 'default')} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56" /></svg>
    )
  },
}

const label: Component = {
  slug: 'label',
  name: 'Label',
  description: 'A form label with an optional disabled (muted) state.',
  controls: [
    { key: 'text', label: 'Text', type: 'text', default: 'Username' },
    { key: 'data-disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'for', type: String, default: EMPTY, desc: 'ID of the associated control.' },
    { name: 'data-disabled', type: Boolean, default: EMPTY, desc: '"true" for muted state.' },
  ],
  render(s) {
    return (
      <label className="sheerly-label" data-disabled={on(s, 'data-disabled') ? 'true' : undefined}>
        {s.text ?? ''}
      </label>
    )
  },
}

const textarea: Component = {
  slug: 'textarea',
  name: 'Textarea',
  description: 'A multi-line text field that auto-sizes to its content.',
  controls: [
    { key: 'placeholder', label: 'Placeholder', type: 'text', default: 'Write something...' },
    { key: 'aria-invalid', label: 'Invalid', type: 'boolean' },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'placeholder', type: String, default: EMPTY, desc: 'Placeholder text.' },
    { name: 'aria-invalid', type: Boolean, default: EMPTY, desc: 'Shows the error ring.' },
    { name: 'disabled', type: Boolean, default: EMPTY, desc: 'Disables the field.' },
  ],
  render(s) {
    return (
      <textarea
        className="sheerly-textarea"
        placeholder={s.placeholder ?? ''}
        aria-invalid={on(s, 'aria-invalid') ? 'true' : undefined}
        disabled={on(s, 'disabled')}
        style={{ width: 300 }}
        readOnly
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
    { key: 'checked', label: 'Checked', type: 'boolean', default: '' },
    { key: 'aria-invalid', label: 'Invalid', type: 'boolean' },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'checked', type: Boolean, default: EMPTY, desc: 'Checked state.' },
    { name: 'aria-invalid', type: Boolean, default: EMPTY, desc: 'Shows the error ring.' },
    { name: 'disabled', type: Boolean, default: EMPTY, desc: 'Disables the checkbox.' },
  ],
  render(s) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <input
          className="sheerly-checkbox"
          type="checkbox"
          id="cb"
          checked={on(s, 'checked')}
          aria-invalid={on(s, 'aria-invalid') ? 'true' : undefined}
          disabled={on(s, 'disabled')}
          readOnly
        />
        <label className="sheerly-label" htmlFor="cb">{s.label ?? ''}</label>
      </div>
    )
  },
}

const kbd: Component = {
  slug: 'kbd',
  name: 'Kbd',
  description: 'Keyboard key hints, optionally grouped into a combo.',
  controls: [{ key: 'keys', label: 'Keys (comma sep)', type: 'text', default: '\u2318, K' }],
  props: [{ name: 'kbd', type: String, default: EMPTY, desc: 'A single key. Wrap in .sheerly-kbd-group for a combo.' }],
  render(s) {
    const keys = (s.keys ?? '').split(',').map((k) => k.trim()).filter(Boolean)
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
  props: [{ name: 'data-orientation', type: String, default: '"horizontal"', desc: '"vertical" for a vertical line.' }],
  render(s) {
    if (s['data-orientation'] === 'vertical') {
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, height: 24 }}>
          <span style={{ fontSize: 14 }}>Docs</span>
          <div className="sheerly-separator" data-orientation="vertical" />
          <span style={{ fontSize: 14 }}>Source</span>
        </div>
      )
    }
    return (
      <div style={{ width: 280 }}>
        <p style={{ fontSize: 14 }}>Above</p>
        <div className="sheerly-separator" style={{ margin: '8px 0' }} />
        <p style={{ fontSize: 14 }}>Below</p>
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
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'value', type: Number, default: EMPTY, desc: 'Current value.' },
    { name: 'min / max', type: Number, default: '0 / 100', desc: 'Range bounds.' },
    { name: 'disabled', type: Boolean, default: EMPTY, desc: 'Disables the slider.' },
  ],
  render(s) {
    return (
      <input
        className="sheerly-slider"
        type="range"
        min={0}
        max={100}
        value={Number(s.value ?? '0') || 0}
        disabled={on(s, 'disabled')}
        style={{ width: 280 }}
        readOnly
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
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'SM', value: 'sm' },
        { label: 'Default', value: 'default' },
        { label: 'LG', value: 'lg' },
      ],
    },
    { key: 'aria-invalid', label: 'Invalid', type: 'boolean' },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'data-size', type: String, default: '"default"', desc: 'sm, default, lg.' },
    { name: 'aria-invalid', type: Boolean, default: EMPTY, desc: 'Shows the error ring.' },
    { name: 'disabled', type: Boolean, default: EMPTY, desc: 'Disables the select.' },
  ],
  render(s) {
    return (
      <select
        className="sheerly-select"
        data-size={attr(s, 'data-size', 'default')}
        aria-invalid={on(s, 'aria-invalid') ? 'true' : undefined}
        disabled={on(s, 'disabled')}
        defaultValue=""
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
      key: 'data-variant', label: 'Variant', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Line', value: 'line' },
      ],
    },
  ],
  props: [
    { name: 'data-variant', type: String, default: '"default"', desc: 'default or line (on the list).' },
    { name: 'aria-selected', type: Boolean, default: EMPTY, desc: 'Marks the active trigger.' },
  ],
  render(s) {
    return (
      <div className="sheerly-tabs" style={{ width: '100%', maxWidth: 400 }}>
        <div className="sheerly-tabs-list" data-variant={attr(s, 'data-variant', 'default')} role="tablist">
          <button className="sheerly-tabs-trigger" role="tab" aria-selected="true" data-state="active">Account</button>
          <button className="sheerly-tabs-trigger" role="tab" aria-selected="false">Password</button>
        </div>
        <div className="sheerly-tabs-content">
          <p style={{ fontSize: 14, padding: '8px 0' }}>Make changes to your account here.</p>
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
    {
      key: '--sheerly-tooltip-position', label: 'Position', type: 'select', default: 'block-start',
      options: [
        { label: 'Top', value: 'block-start' },
        { label: 'Bottom', value: 'block-end' },
        { label: 'Left', value: 'inline-start' },
        { label: 'Right', value: 'inline-end' },
      ],
    },
  ],
  props: [
    { name: 'text', type: String, default: EMPTY, desc: 'Tooltip label.' },
    { name: '--sheerly-tooltip-position', type: String, default: '"block-start"', desc: 'CSS var: block-start (top), block-end, inline-start, inline-end.' },
  ],
  render(s) {
    const style = cssVars(s, ['--sheerly-tooltip-position'], { '--sheerly-tooltip-position': 'block-start' })
    return (
      <span className="sheerly-tooltip" style={style}>
        <button className="sheerly-button" data-variant="secondary" interestfor="tip">Hover me</button>
        <span className="sheerly-tooltip-content" id="tip" popover="hint">{s.text ?? ''}</span>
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
    { key: 'footer', label: 'Footer', type: 'boolean', default: '' },
  ],
  props: [
    { name: 'title', type: String, default: EMPTY, desc: '.sheerly-card-title inside header.' },
    { name: 'description', type: String, default: EMPTY, desc: '.sheerly-card-description inside header.' },
    { name: 'data-size', type: String, default: '"default"', desc: '"sm" for a tighter card.' },
  ],
  render(s) {
    return (
      <div className="sheerly-card" data-size={attr(s, 'data-size', 'default')} style={{ width: 340 }}>
        <div className="sheerly-card-header">
          <h3 className="sheerly-card-title">{s.title ?? ''}</h3>
          <p className="sheerly-card-description">{s.description ?? ''}</p>
        </div>
        <div className="sheerly-card-content">
          <p style={{ fontSize: 14 }}>Manage how you receive updates.</p>
        </div>
        {on(s, 'footer') ? (
          <div className="sheerly-card-footer">
            <button className="sheerly-button">Save</button>
          </div>
        ) : null}
      </div>
    )
  },
}

const accordion: Component = {
  slug: 'accordion',
  name: 'Accordion',
  description: 'A stack of native details items with exclusive-open behaviour.',
  controls: [{ key: 'open', label: 'First open', type: 'boolean', default: '' }],
  props: [
    { name: 'name', type: String, default: EMPTY, desc: 'Shared name for exclusive open behaviour.' },
    { name: 'open', type: Boolean, default: EMPTY, desc: 'Opens the item by default.' },
  ],
  render(s) {
    return (
      <div style={{ width: '100%', maxWidth: 480 }}>
        <details className="sheerly-accordion" name="faq" open={on(s, 'open')}>
          <summary>What are your shipping options?</summary>
          <div className="sheerly-accordion-content">
            <p>We offer standard, express, and overnight shipping.</p>
          </div>
        </details>
        <details className="sheerly-accordion" name="faq">
          <summary>What is your return policy?</summary>
          <div className="sheerly-accordion-content">
            <p>We accept returns within 30 days of purchase.</p>
          </div>
        </details>
      </div>
    )
  },
}

const dialog: Component = {
  slug: 'dialog',
  name: 'Dialog',
  description: 'A modal dialog built on the native dialog element. Click the trigger to open.',
  controls: [
    { key: 'title', label: 'Title', type: 'text', default: 'Edit Profile' },
    { key: 'destructive', label: 'Destructive', type: 'boolean' },
  ],
  props: [
    { name: 'title', type: String, default: EMPTY, desc: '.sheerly-dialog-title inside header.' },
    { name: '.showModal()', type: 'Method', default: '\u2014', desc: 'Call to open the dialog.' },
  ],
  render(s) {
    const openDialog = (e: React.MouseEvent<HTMLButtonElement>) =>
      (e.currentTarget.nextElementSibling as HTMLDialogElement).showModal()
    const close = (e: React.MouseEvent<HTMLButtonElement>) =>
      e.currentTarget.closest('dialog')!.close()
    return (
      <>
        <button className="sheerly-button" onClick={openDialog}>{s.title ?? ''}</button>
        <dialog className="sheerly-dialog">
          <button className="sheerly-dialog-close" onClick={close} aria-label="Close">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
          </button>
          <div className="sheerly-dialog-header">
            <h3 className="sheerly-dialog-title">{s.title ?? ''}</h3>
            <p className="sheerly-dialog-description">Make changes here. Click save when you're done.</p>
          </div>
          <div className="sheerly-dialog-footer">
            <button className="sheerly-button" data-variant="secondary" onClick={close}>Cancel</button>
            <button className="sheerly-button" data-variant={on(s, 'destructive') ? 'destructive' : undefined} onClick={close}>Confirm</button>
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
    { name: '.sheerly-table', type: 'Class', default: '\u2014', desc: 'Applied to table. Inner elements are semantic HTML.' },
    { name: 'data-state', type: String, default: EMPTY, desc: '"selected" on a tr to highlight it.' },
  ],
  render(s) {
    return (
      <div className="sheerly-table-container" style={{ maxWidth: 520 }}>
        <table className="sheerly-table">
          <thead>
            <tr>
              <th>Invoice</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ fontWeight: 500 }}>INV001</td>
              <td>Paid</td>
              <td style={{ textAlign: 'right' }}>$250.00</td>
            </tr>
            <tr>
              <td style={{ fontWeight: 500 }}>INV002</td>
              <td>Pending</td>
              <td style={{ textAlign: 'right' }}>$150.00</td>
            </tr>
          </tbody>
          {on(s, 'footer') ? (
            <tfoot>
              <tr>
                <td colSpan={2}>Total</td>
                <td style={{ textAlign: 'right', fontWeight: 500 }}>$400.00</td>
              </tr>
            </tfoot>
          ) : null}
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
  props: [{ name: 'style', type: 'Inline', default: '\u2014', desc: 'Set width / height / border-radius inline.' }],
  render(s) {
    if (s.shape === 'line') return <div className="sheerly-skeleton" style={{ width: 240, height: 14 }} />
    if (s.shape === 'circle') return <div className="sheerly-skeleton" style={{ width: 48, height: 48, borderRadius: 9999 }} />
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div className="sheerly-skeleton" style={{ width: 40, height: 40, borderRadius: 9999 }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div className="sheerly-skeleton" style={{ width: 200, height: 14 }} />
          <div className="sheerly-skeleton" style={{ width: 140, height: 14 }} />
        </div>
      </div>
    )
  },
}

const radio: Component = {
  slug: 'radio',
  name: 'Radio',
  description: 'A group of mutually-exclusive radio buttons.',
  controls: [{ key: 'disabled', label: 'Disable last', type: 'boolean' }],
  props: [
    { name: 'name', type: String, default: EMPTY, desc: 'Shared name groups the radios.' },
    { name: 'checked', type: Boolean, default: EMPTY, desc: 'Selected option.' },
    { name: 'disabled', type: Boolean, default: EMPTY, desc: 'Disables an option.' },
  ],
  render(s) {
    return (
      <div className="sheerly-radio-group">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input className="sheerly-radio" type="radio" name="plan" id="free" value="free" defaultChecked />
          <label className="sheerly-label" htmlFor="free">Free</label>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input className="sheerly-radio" type="radio" name="plan" id="pro" value="pro" />
          <label className="sheerly-label" htmlFor="pro">Pro</label>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input className="sheerly-radio" type="radio" name="plan" id="ent" value="ent" disabled={on(s, 'disabled')} />
          <label className="sheerly-label" htmlFor="ent">Enterprise</label>
        </div>
      </div>
    )
  },
}

// Every component is a named export. The docs collect them with
// `import * as registry` — so adding one below auto-surfaces it in the UI.
export {
  button, badge, card, checkbox, dialog, accordion, separator, input, label,
  kbd, progress, radio, select, skeleton, slider, spinner, switchComp, table,
  tabs, textarea, tooltip, avatar,
}
