// Pure helpers for turning the live preview DOM into a pretty-printed,
// syntax-highlighted snippet.
//
// Two sibling functions share one source of truth — the mounted DOM:
//   - toHtmlSnippet()  → HTML source (`class="…"`, `checked`, `<div></div>`)
//   - toReactSnippet() → React source using the wrapper components (`<Card>`,
//                        `<CardHeader>`, `<Button as="a">`, `defaultChecked`).
//
// toReactSnippet() reverse-maps each element's `sheerly-*` class back to the
// wrapper component that renders it (via the lazily built wrapper map — loaded
// on first call, so the docs never render the wrapper library for the default
// HTML view), dropping the implied class and emitting the wrapper's own props.
// Elements without a component class (utility wrappers, `<option>`,
// `<selectedcontent>`, plain `<div>`s) fall back to JSX form (`className`,
// self-closing).

import type { WrapperMap, WrapperMatch } from './wrapper-map.ts'

// The wrapper map renders every src/ wrapper once. Load it on the first
// React-snippet request only: the dynamic import keeps the whole wrapper
// library out of the initial bundle, and the module defers its build to a
// macrotask so it never runs inside a React lifecycle.
let pending: Promise<WrapperMap> | null = null
function loadWrapperMap(): Promise<WrapperMap> {
  pending ??= import('./wrapper-map.ts').then((m) => m.loadWrapperMap())
  return pending
}

const VOID_TAGS = new Set(['input', 'img', 'br', 'hr', 'source', 'track', 'wbr', 'col', 'area', 'base', 'embed', 'link', 'meta', 'param'])

// HTML attribute names that need camelCasing (or renaming) in JSX.
const JSX_PROP: Record<string, string> = {
  class: 'className',
  for: 'htmlFor',
  tabindex: 'tabIndex',
  maxlength: 'maxLength',
  minlength: 'minLength',
  contenteditable: 'contentEditable',
  autocomplete: 'autoComplete',
  autofocus: 'autoFocus',
  autoplay: 'autoPlay',
  colspan: 'colSpan',
  rowspan: 'rowSpan',
  novalidate: 'noValidate',
  spellcheck: 'spellCheck',
  crossorigin: 'crossOrigin',
}

interface Attr {
  name: string
  value: string
}

// Reflected state (a controlled DOM property, not an attribute) is re-emitted
// under the *component's* own uncontrolled prop name. Keyed by the component's
// root class so each wrapper gets the prop it actually understands.
interface ReflectedState {
  prop: string
  /** Read the live state off the DOM node. */
  read: (el: Element) => string | boolean | null
}
const REFLECTED_STATE: Record<string, ReflectedState> = {
  'sheerly-checkbox': { prop: 'defaultChecked', read: (e) => (e instanceof HTMLInputElement && e.type === 'checkbox' ? e.checked : null) },
  'sheerly-radio': { prop: 'defaultChecked', read: (e) => (e instanceof HTMLInputElement && e.type === 'radio' ? e.checked : null) },
  'sheerly-switch': { prop: 'defaultChecked', read: (e) => (e instanceof HTMLInputElement && e.type === 'checkbox' ? e.checked : null) },
  'sheerly-slider': { prop: 'defaultValue', read: (e) => (e instanceof HTMLInputElement && e.type === 'range' ? e.value : null) },
  'sheerly-select': { prop: 'defaultValue', read: (e) => (e instanceof HTMLSelectElement ? e.value : null) },
  'sheerly-progress': { prop: 'value', read: (e) => (e instanceof HTMLProgressElement ? String(e.value) : null) },
  'sheerly-accordion': { prop: 'defaultOpen', read: (e) => (e instanceof HTMLDetailsElement ? e.open : null) },
  // Toggle renders a <label> + hidden <input type=checkbox>; collapse both into
  // the wrapper's `defaultPressed` prop and drop the inner input from children.
  'sheerly-toggle': {
    prop: 'defaultPressed',
    read: (e) => (e.querySelector('input[type="checkbox"]') as HTMLInputElement | null)?.checked ?? null,
  },
}

const REFLECTED_ATTRS = new Set(['checked', 'value', 'open', 'defaultChecked', 'defaultValue', 'defaultOpen', 'defaultPressed'])

// Components whose class sits on a wrapper element while a fixed inner
// element is the real control (CommandInput = wrapper div + <input>): the
// inner element's attributes hoist onto the component tag and it drops out
// of the children.
const HOISTED_INNER: Record<string, string> = {
  'sheerly-command-input-wrapper': 'input',
}

// Attributes that are genuinely boolean: an empty value is the "on" form, so
// JSX writes them bare (`disabled`, `defaultChecked`). Everything else with an
// empty value is a real string prop and must be written `name=""` — JSX treats
// a bare non-boolean prop as `true` (`<option value>` would become value="true").
const BOOL_ATTRS = new Set([
  'disabled', 'checked', 'selected', 'required', 'readonly', 'open', 'autofocus',
  'multiple', 'hidden', 'loop', 'muted', 'autoplay', 'controls', 'default', 'reversed',
  'allowfullscreen', 'async', 'defer', 'download', 'itemscope', 'novalidate', 'formnovalidate',
  'defaultChecked', 'defaultOpen', 'defaultPressed',
])

/** Stringify JSX props, omitting empty-valued boolean attributes as bare names. */
function propsString(parts: Attr[]): string {
  return parts
    .map((a) => (a.value === '' && BOOL_ATTRS.has(a.name) ? a.name : `${a.name}="${a.value}"`))
    .join(' ')
}

/** Pretty-print a live DOM node into indented, HTML-source-like markup. */
function nodeToHtml(node: Node, indent = 0, sheerlyOnly = false): string {
  const pad = '  '.repeat(indent)
  if (node.nodeType === Node.TEXT_NODE) {
    const text = node.textContent?.trim() ?? ''
    return text ? pad + text : ''
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return ''

  const el = node as Element
  const tag = el.tagName.toLowerCase()
  const parts = Array.from(el.attributes)
    // Drop the readonly attr we add purely to silence React controlled-input warnings.
    .filter((a) => a.name !== 'readonly')
    // When requested, keep only sheerly-* class names, dropping utility classes.
    .map((a) => {
      if (!sheerlyOnly || a.name !== 'class') return { name: a.name, value: a.value }
      const kept = a.value.split(/\s+/).filter((c) => c.startsWith('sheerly-')).join(' ')
      return { name: a.name, value: kept }
    })
    // A class attribute left empty by filtering is omitted entirely.
    .filter((a) => !(sheerlyOnly && a.name === 'class' && a.value === ''))

  // Some states live as DOM *properties*, not attributes (React sets them that
  // way for controlled inputs). Reflect them back into the snippet so the code
  // matches what's on screen.
  if (el instanceof HTMLInputElement) {
    if ((el.type === 'checkbox' || el.type === 'radio') && el.checked && !el.hasAttribute('checked')) parts.push({ name: 'checked', value: '' })
    if (el.type === 'range' && !el.hasAttribute('value')) parts.push({ name: 'value', value: el.value })
  }
  if (el instanceof HTMLProgressElement && !el.hasAttribute('value')) parts.push({ name: 'value', value: String(el.value) })
  if (el instanceof HTMLDetailsElement && el.open && !el.hasAttribute('open')) parts.push({ name: 'open', value: '' })

  const attrs = parts.map((a) => (a.value === '' ? a.name : `${a.name}="${a.value}"`)).join(' ')
  const open = attrs ? `<${tag} ${attrs}>` : `<${tag}>`

  if (VOID_TAGS.has(tag)) return pad + open.replace(/>$/, ' />')

  const children = Array.from(el.childNodes)
    .map((c) => nodeToHtml(c, indent + 1, sheerlyOnly))
    .filter(Boolean)

  if (children.length === 0) return `${pad}${open}</${tag}>`

  // Inline a single short text child on one line.
  if (children.length === 1 && el.childNodes[0].nodeType === Node.TEXT_NODE) {
    return `${pad}${open}${children[0].trim()}</${tag}>`
  }
  return `${pad}${open}\n${children.join('\n')}\n${pad}</${tag}>`
}

/** Pretty-print a live DOM node as React (wrapper components + JSX for the rest). */
function nodeToReact(node: Node, indent = 0, sheerlyOnly = false, map: WrapperMap): string {
  const pad = '  '.repeat(indent)
  if (node.nodeType === Node.TEXT_NODE) {
    const text = node.textContent?.trim() ?? ''
    return text ? pad + text : ''
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return ''

  const el = node as Element
  const tag = el.tagName.toLowerCase()
  const classList = (el.getAttribute('class') ?? '').split(/\s+/)

  // Is this element produced by a React wrapper? Candidates come from its
  // sheerly-* classes; the rendered tag disambiguates shared classes
  // (DropdownMenuItem=<button> vs DropdownMenuLinkItem=<a>), then full coverage
  // of the wrapper's own class list wins — a bare sheerly-button is Button,
  // sheerly-button + sheerly-alert-dialog-action is AlertDialogAction.
  const candidates: WrapperMatch[] = []
  for (const cls of classList) {
    for (const m of map.get(cls) ?? []) {
      if (!candidates.includes(m)) candidates.push(m)
    }
  }
  const byTag = candidates.filter((m) => m.defaultTag === tag)
  const pool = byTag.length > 0 ? byTag : candidates
  const elClasses = new Set(classList)
  const score = (m: WrapperMatch) => {
    const cover = m.classes.filter((c) => elClasses.has(c)).length
    return (cover === m.classes.length ? 1000 : 0) + cover
  }
  const match = pool.reduce<WrapperMatch | undefined>(
    (best, m) => (best === undefined || score(m) > score(best) ? m : best),
    undefined,
  )

  if (match) {
    // Props: every attribute except the implied class (and the dropped readonly),
    // remapped to JSX names, minus reflected-state attrs we re-emit ourselves.
    let parts: Attr[] = Array.from(el.attributes)
      .filter((a) => a.name !== 'class' && a.name !== 'readonly' && !REFLECTED_ATTRS.has(a.name))
      .map((a) => ({ name: JSX_PROP[a.name] ?? a.name, value: a.value }))

    // Polymorphic `as`: if the DOM tag isn't the wrapper's default, say so.
    if (match.defaultTag !== tag) parts.unshift({ name: 'as', value: tag })

    // Reflected controlled state → the wrapper's uncontrolled prop.
    let stateProp: string | null = null
    let children = Array.from(el.childNodes)
    const stateKey = match.classes.find((c) => c in REFLECTED_STATE)
    const cfg = stateKey ? REFLECTED_STATE[stateKey] : undefined
    if (cfg) {
      const val = cfg.read(el)
      if (val) stateProp = typeof val === 'boolean' ? cfg.prop : `${cfg.prop}="${val}"`
      if (stateKey === 'sheerly-toggle') {
        children = children.filter((ch) => !(ch instanceof HTMLElement && ch.matches('input[type="checkbox"]')))
      }
    }

    const hoistKey = match.classes.find((c) => c in HOISTED_INNER)
    const innerSel = hoistKey ? HOISTED_INNER[hoistKey] : undefined
    if (innerSel) {
      const inner = el.querySelector(innerSel)
      if (inner) {
        parts.push(
          ...Array.from(inner.attributes)
            .filter((a) => a.name !== 'class' && !REFLECTED_ATTRS.has(a.name))
            .map((a) => ({ name: JSX_PROP[a.name] ?? a.name, value: a.value })),
        )
        children = children.filter((ch) => ch !== inner)
      }
    }

    const propStr = [stateProp, propsString(parts)].filter(Boolean).join(' ')
    const open = propStr ? `<${match.name} ${propStr}>` : `<${match.name}>`
    const childCode = children.map((c) => nodeToReact(c, indent + 1, sheerlyOnly, map)).filter(Boolean)
    if (childCode.length === 0) return `${pad}${open.replace(/>$/, ' />')}`
    if (childCode.length === 1 && children[0].nodeType === Node.TEXT_NODE) {
      return `${pad}${open}${childCode[0].trim()}</${match.name}>`
    }
    return `${pad}${open}\n${childCode.join('\n')}\n${pad}</${match.name}>`
  }

  // --- Plain (non-component) element → JSX form ---
  let parts: Attr[] = Array.from(el.attributes)
    .filter((a) => a.name !== 'readonly')
    .map((a) => {
      if (!sheerlyOnly || a.name !== 'class') return { name: a.name, value: a.value }
      const kept = a.value.split(/\s+/).filter((c) => c.startsWith('sheerly-')).join(' ')
      return { name: a.name, value: kept }
    })
    .filter((a) => !(sheerlyOnly && a.name === 'class' && a.value === ''))
  for (const a of parts) a.name = JSX_PROP[a.name] ?? a.name

  if (el instanceof HTMLInputElement) {
    if ((el.type === 'checkbox' || el.type === 'radio') && el.checked && !el.hasAttribute('checked')) parts.push({ name: 'defaultChecked', value: '' })
    if (el.type === 'range' && !el.hasAttribute('value')) parts.push({ name: 'defaultValue', value: el.value })
  }
  if (el instanceof HTMLProgressElement && !el.hasAttribute('value')) parts.push({ name: 'value', value: String(el.value) })
  if (el instanceof HTMLDetailsElement && el.open && !el.hasAttribute('open')) parts.push({ name: 'defaultOpen', value: '' })

  const attrs = propsString(parts)
  const open = attrs ? `<${tag} ${attrs}>` : `<${tag}>`

  if (VOID_TAGS.has(tag)) return pad + open.replace(/>$/, ' />')

  const children = Array.from(el.childNodes)
    .map((c) => nodeToReact(c, indent + 1, sheerlyOnly, map))
    .filter(Boolean)

  if (children.length === 0) return `${pad}${open.replace(/>$/, ' />')}`

  if (children.length === 1 && el.childNodes[0].nodeType === Node.TEXT_NODE) {
    return `${pad}${open}${children[0].trim()}</${tag}>`
  }
  return `${pad}${open}\n${children.join('\n')}\n${pad}</${tag}>`
}

export function toHtmlSnippet(container: HTMLElement, sheerlyOnly = false): string {
  return Array.from(container.childNodes)
    .map((n) => nodeToHtml(n, 0, sheerlyOnly))
    .filter(Boolean)
    .join('\n')
}

export async function toReactSnippet(container: HTMLElement, sheerlyOnly: boolean): Promise<string> {
  const map = await loadWrapperMap()
  return Array.from(container.childNodes)
    .map((n) => nodeToReact(n, 0, sheerlyOnly, map))
    .filter(Boolean)
    .join('\n')
}

export function highlight(code: string): string {
  const esc = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  return esc
    .replace(/([\w-]+)=(&quot;|")(.*?)(&quot;|")/g, (_m, name, q1, val, q2) =>
      `<span class="tok-attr">${name}</span>=<span class="tok-str">${q1}${val}${q2}</span>`,
    )
    .replace(/(&lt;\/?)([\w-]+)/g, `$1<span class="tok-tag">$2</span>`)
}
