// Serialize the live DOM through one traversal for HTML and React snippets.
import { useLayoutEffect, useState, type RefObject } from 'react'
import type { PropMetadata, PropSchema } from '../../vite.config.doc.ts'
import type { WrapperMap, WrapperMatch, WrapperTarget } from './wrapper-map.ts'

declare const __SHEERLY_SNIPPET_PROPS__: PropMetadata
const metadata = __SHEERLY_SNIPPET_PROPS__
let pending: Promise<WrapperMap> | undefined
const normalize = (name: string) => name.replace(/-/g, '').toLowerCase()
const VOID_TAGS = new Set(['input', 'img', 'br', 'hr', 'source', 'track', 'wbr', 'col', 'area', 'base', 'embed', 'link', 'meta', 'param'])

interface Attr {
  name: string
  value: string
  expression?: string
}
interface Context {
  react: boolean
  sheerlyOnly: boolean
  map?: WrapperMap
}

function schemaFor(el: Element, match?: WrapperMatch): PropSchema {
  return { ...metadata.schemas[metadata.base], ...metadata.schemas[metadata.elements[el.localName]], ...match?.props }
}
function propName(name: string, schema: PropSchema): string {
  if (name === 'class') return 'className'
  if (name === 'for') return 'htmlFor'
  return Object.keys(schema).find((prop) => normalize(prop) === normalize(name)) ?? name
}
function escapeMarkup(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

// Preserve shorthands with var(), which CSSOM exposes as empty longhands.
function styleExpression(style: CSSStyleDeclaration): string {
  const declarations: string[] = []
  let start = 0, depth = 0, quote = ''
  const css = style.cssText
  for (let i = 0; i < css.length; i++) {
    const ch = css[i]
    if (ch === '\\') { i++; continue }
    if (quote) {
      if (ch === quote) quote = ''
    } else if (ch === '"' || ch === "'") quote = ch
    else if (ch === '(') depth++
    else if (ch === ')') depth--
    else if (ch === ';' && depth === 0) {
      declarations.push(css.slice(start, i))
      start = i + 1
    }
  }
  declarations.push(css.slice(start))
  let custom = false
  const entries = declarations.filter((entry) => entry.trim()).map((entry) => {
    const colon = entry.indexOf(':')
    const key = entry.slice(0, colon).trim()
    custom ||= key.startsWith('--')
    const prop = key.startsWith('--') ? key : key.replace(/^-ms-/, 'ms-').replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase())
    return `${JSON.stringify(prop)}: ${JSON.stringify(entry.slice(colon + 1).trim())}`
  })
  return `{ ${entries.join(', ')} }${custom ? " as import('react').CSSProperties" : ''}`
}

function setAttr(parts: Attr[], name: string, value: string | boolean, expression?: string) {
  const index = parts.findIndex((a) => a.name === name)
  if (index !== -1) parts.splice(index, 1)
  if (value !== false) parts.push({ name, value: value === true ? '' : value, expression })
}

/** Read mutable native properties, replacing stale or controlled attributes. */
function reflectState(el: Element, parts: Attr[], react: boolean) {
  if (el instanceof HTMLInputElement) {
    if (el.type === 'checkbox' || el.type === 'radio') {
      setAttr(parts, 'checked', false)
      setAttr(parts, react ? 'defaultChecked' : 'checked', el.checked)
    } else if (el.type !== 'file') {
      setAttr(parts, 'value', false)
      setAttr(parts, react ? 'defaultValue' : 'value', el.value)
    }
  }
  if (el instanceof HTMLTextAreaElement && react) setAttr(parts, 'defaultValue', el.value)
  if (el instanceof HTMLSelectElement && react) {
    setAttr(parts, 'value', false)
    const values = Array.from(el.selectedOptions, (option) => option.value)
    setAttr(parts, 'defaultValue', el.value, el.multiple ? JSON.stringify(values) : undefined)
  }
  if (el instanceof HTMLOptionElement) setAttr(parts, 'selected', react ? false : el.selected)
  if (el instanceof HTMLProgressElement && el.position !== -1) setAttr(parts, 'value', String(el.value))
  if (el instanceof HTMLDetailsElement) setAttr(parts, 'open', el.open)
}

function attributes(el: Element, ctx: Context, match?: WrapperMatch, target?: WrapperTarget): Attr[] {
  const schema = schemaFor(el, match)
  const parts: Attr[] = Array.from(el.attributes, ({ name, value }) => ({ name: ctx.react ? propName(name, schema) : name, value }))
    .filter((a) => target?.attributes[normalize(a.name)] !== a.value)
  for (const a of parts) {
    if (a.name === 'class' || a.name === 'className') {
      a.value = a.value.split(/\s+/).filter((c) =>
        (!ctx.sheerlyOnly || c.startsWith('sheerly-')) && !target?.classes.includes(c),
      ).join(' ')
    }
  }
  reflectState(el, parts, ctx.react)
  // React's style prop cannot represent declaration priorities.
  if (ctx.react && (el instanceof HTMLElement || el instanceof SVGElement)
    && Array.from(el.style).some((key) => el.style.getPropertyPriority(key))) {
    setAttr(parts, 'style', false)
    setAttr(parts, 'ref', '', `(node) => { node?.setAttribute('style', ${JSON.stringify(el.style.cssText)}) }`)
  }
  for (const a of parts) {
    if (!ctx.react) continue
    if (a.name === 'style' && (el instanceof HTMLElement || el instanceof SVGElement)) a.expression = styleExpression(el.style)
    else if (schema[a.name] === 'number') a.expression = String(Number(a.value))
    else if (schema[a.name] === 'boolean') a.expression = a.value === 'false' ? 'false' : 'true'
  }
  return parts.filter((a) => !['class', 'className'].includes(a.name) || a.value !== '')
}

function findWrapper(el: Element, map?: WrapperMap): WrapperMatch | undefined {
  const candidates = [...new Set(Array.from(el.classList).flatMap((c) => map?.get(c) ?? []))]
  return candidates.filter((m) => m.classes.every((c) => el.classList.contains(c))
    && (m.defaultTag === el.localName || 'as' in m.props))
    .sort((a, b) => b.classes.length - a.classes.length
      || Number(b.defaultTag === el.localName) - Number(a.defaultTag === el.localName))[0]
}

function wrapperProps(el: Element, match: WrapperMatch, ctx: Context): Attr[] | undefined {
  const parts: Attr[] = []
  if (match.defaultTag !== el.localName) parts.unshift({ name: 'as', value: el.localName })
  for (const target of match.targets) {
    const inner = target.selector ? el.querySelector(target.selector) : el
    if (!inner) return undefined
    const routes = match.routes.filter((r) => r.selector === target.selector)
    for (const attr of attributes(inner, ctx, match, target)) {
      const route = routes.find((r) => r.attribute === attr.name)
      const name = route?.prop ?? attr.name
      // Fall back to native markup rather than dropping unrepresentable DOM attributes.
      if (!route && (!match.forwardTo.includes(target.selector)
        || (!(name in schemaFor(inner, match)) && !/^(data|aria)-/.test(name)))) return undefined
      const previous = parts.find((a) => a.name === name)
      if (previous && (previous.value !== attr.value || previous.expression !== attr.expression)) return undefined
      if (!previous) parts.push({ ...attr, name })
    }
  }
  return parts
}

function serialize(node: Node, ctx: Context, indent = 0, inline = false): string {
  const pad = '  '.repeat(indent)
  if (node.nodeType === Node.TEXT_NODE) {
    const text = node.textContent ?? ''
    if (!text) return ''
    // JSX strips line-boundary whitespace; expressions preserve the live text exactly.
    if (ctx.react && /[\r\n\t]|^\s|\s$/.test(text)) return `{${JSON.stringify(text)}}`
    return ctx.react ? escapeMarkup(text).replace(/\{/g, '&#123;').replace(/\}/g, '&#125;') : escapeMarkup(text).replace(/\r/g, '&#13;')
  }
  if (!(node instanceof Element)) return ''
  let match = ctx.react ? findWrapper(node, ctx.map) : undefined
  let attrs = match ? wrapperProps(node, match, ctx) : undefined
  if (!attrs) {
    match = undefined
    attrs = attributes(node, ctx)
  }
  const tag = match?.name ?? node.localName
  const schema = schemaFor(node, match)
  const props = attrs.map((a) => {
    if (ctx.react && a.expression) return a.expression === 'true' ? a.name : `${a.name}={${a.expression}}`
    if (ctx.react && /[\r\n\t]/.test(a.value)) return `${a.name}={${JSON.stringify(a.value)}}`
    if (!ctx.react && a.value === '' && schema[propName(a.name, schema)] === 'boolean') return a.name
    return `${a.name}="${escapeMarkup(a.value).replace(/\r/g, '&#13;')}"`
  })
  const generated = new Set<Node | null>(match?.targets.filter((t) => t.selector).map((t) => node.querySelector(t.selector)))
  const children = node instanceof HTMLTextAreaElement ? [] : Array.from(node.childNodes).filter((c) => !generated.has(c))
  // Keep mixed content inline; formatting between inline elements changes rendered spaces.
  const compact = inline || children.some((c) => c.nodeType === Node.TEXT_NODE)
  const code = children.map((c) => serialize(c, ctx, compact ? 0 : indent + 1, compact)).filter(Boolean)
  const empty = ctx.react ? code.length === 0 : VOID_TAGS.has(tag)
  const end = empty ? ' />' : '>'
  const multiline = !inline && props.join(' ').length + tag.length + pad.length >= 100
  const open = multiline
    ? `${pad}<${tag}\n${props.map((p) => `${pad}  ${p}`).join('\n')}\n${pad}${end.trimStart()}`
    : `${pad}<${tag}${props.length ? ' ' + props.join(' ') : ''}${end}`
  if (empty) return open
  // HTML parsing consumes the first newline inside textarea and pre.
  if (node instanceof HTMLTextAreaElement) return `${open}${escapeMarkup(node.value).replace(/^\n/, '\n\n').replace(/\r/g, '&#13;')}</${tag}>`
  if (!code.length) return `${open}</${tag}>`
  if (compact) {
    const content = code.join('')
    return `${open}${!ctx.react && node.localName === 'pre' ? content.replace(/^\n/, '\n\n') : content}</${tag}>`
  }
  return `${open}\n${code.join('\n')}\n${pad}</${tag}>`
}

function snippet(container: HTMLElement, ctx: Context): string {
  return Array.from(container.childNodes, (node) => serialize(node, ctx)).filter(Boolean).join('\n')
}
export function toHtmlSnippet(container: HTMLElement, sheerlyOnly = false): string {
  return snippet(container, { react: false, sheerlyOnly })
}
export async function toReactSnippet(container: HTMLElement, sheerlyOnly = false): Promise<string> {
  pending ??= import('./wrapper-map.ts').then((m) => m.loadWrapperMap())
  return snippet(container, { react: true, sheerlyOnly, map: await pending })
}

export function useSnippet(stageRef: RefObject<HTMLElement | null>, preview: unknown, lang: 'html' | 'react', sheerlyOnly: boolean) {
  const [code, setCode] = useState('')
  useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    let revision = 0
    const update = () => {
      const current = ++revision
      if (lang === 'html') setCode(toHtmlSnippet(stage, sheerlyOnly))
      else toReactSnippet(stage, sheerlyOnly).then((next) => { if (current === revision) setCode(next) })
    }
    update()
    const events = ['input', 'change', 'toggle']
    for (const event of events) stage.addEventListener(event, update, true)
    return () => {
      revision++
      for (const event of events) stage.removeEventListener(event, update, true)
    }
  }, [stageRef, preview, lang, sheerlyOnly])
  return code
}
