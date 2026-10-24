// Serialize the live DOM through one traversal for HTML and React snippets.
import { useLayoutEffect, useState, type RefObject } from 'react'
import type { PropSchema, WrapperMap, WrapperMatch, PropMetadata } from './wrapper-map.ts'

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
  return { ...metadata.schemas[1], ...metadata.schemas[metadata.elements[el.localName]], ...match?.props }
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

function attributes(el: Element, ctx: Context, match?: WrapperMatch): Attr[] {
  const schema = schemaFor(el, match)
  const parts: Attr[] = Array.from(el.attributes, ({ name, value }) => ({ name: ctx.react ? propName(name, schema) : name, value }))
    .filter((a) => !match || match.attributes[normalize(a.name)] !== a.value)
  for (const a of parts) {
    if (a.name === 'class' || a.name === 'className') {
      a.value = a.value.split(/\s+/).filter((c) =>
        (!ctx.sheerlyOnly || c.startsWith('sheerly-')) && !match?.classes.includes(c),
      ).join(' ')
    }
  }
  reflectState(el, parts, ctx.react)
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
  const sameTag = candidates.filter((m) => m.defaultTag === el.localName)
  const score = (m: WrapperMatch) => (m.classes.every((c) => el.classList.contains(c)) ? 1000 : 0)
    + m.classes.filter((c) => el.classList.contains(c)).length
  return (sameTag.length ? sameTag : candidates).sort((a, b) => score(b) - score(a))[0]
}

function wrapperProps(el: Element, match: WrapperMatch, ctx: Context): Attr[] {
  const parts = attributes(el, ctx, match)
  if (match.defaultTag !== el.localName) parts.unshift({ name: 'as', value: el.localName })
  for (const route of match.routes.filter((r) => r.selector)) {
    const inner = el.querySelector(route.selector)
    if (!inner) continue
    const source = route.attribute === 'checked' ? 'defaultChecked'
      : route.attribute === 'value' ? 'defaultValue' : route.attribute
    const attr = attributes(inner, ctx).find((a) => a.name === source || a.name === route.attribute)
    const uncontrolled = match.routes.find((r) => r.selector === route.selector && r.attribute === source)
    if (!attr || (uncontrolled && uncontrolled.prop !== route.prop)) continue
    const value = route.prop === 'className' ? attr.value.split(/\s+/).filter((c) => !route.classes?.includes(c)).join(' ') : attr.value
    if (route.prop !== 'className' || value) parts.push({ ...attr, name: route.prop, value })
  }
  return parts
}

function serialize(node: Node, ctx: Context, indent = 0): string {
  const pad = '  '.repeat(indent)
  if (node.nodeType === Node.TEXT_NODE) {
    const text = escapeMarkup(node.textContent?.trim() ?? '')
    return text ? pad + (ctx.react ? text.replace(/\{/g, '&#123;').replace(/\}/g, '&#125;') : text) : ''
  }
  if (!(node instanceof Element)) return ''
  const match = ctx.react ? findWrapper(node, ctx.map) : undefined
  const tag = match?.name ?? node.localName
  const schema = schemaFor(node, match)
  const props = (match ? wrapperProps(node, match, ctx) : attributes(node, ctx)).map((a) => {
    if (ctx.react && a.expression) return a.expression === 'true' ? a.name : `${a.name}={${a.expression}}`
    if (!ctx.react && a.value === '' && schema[propName(a.name, schema)] === 'boolean') return a.name
    return `${a.name}="${escapeMarkup(a.value)}"`
  })
  const generated = new Set<Node | null>(match?.generated.map((selector) => node.querySelector(selector)))
  const children = node instanceof HTMLTextAreaElement ? [] : Array.from(node.childNodes).filter((c) => !generated.has(c))
  const code = children.map((c) => serialize(c, ctx, indent + 1)).filter(Boolean)
  const empty = ctx.react ? code.length === 0 : VOID_TAGS.has(tag)
  const end = empty ? ' />' : '>'
  const multiline = props.join(' ').length + tag.length + pad.length >= 100
  const open = multiline
    ? `${pad}<${tag}\n${props.map((p) => `${pad}  ${p}`).join('\n')}\n${pad}${end.trimStart()}`
    : `${pad}<${tag}${props.length ? ' ' + props.join(' ') : ''}${end}`
  if (empty) return open
  if (node instanceof HTMLTextAreaElement) return `${open}${escapeMarkup(node.value)}</${tag}>`
  if (!code.length) return `${open}</${tag}>`
  if (!multiline && code.length === 1 && children[0].nodeType === Node.TEXT_NODE) return `${open}${code[0].trim()}</${tag}>`
  return `${open}\n${code.join('\n')}\n${pad}</${tag}>`
}

function snippet(container: HTMLElement, ctx: Context): string {
  return Array.from(container.childNodes, (node) => serialize(node, ctx)).filter(Boolean).join('\n')
}
export function toHtmlSnippet(container: HTMLElement, sheerlyOnly = false): string {
  return snippet(container, { react: false, sheerlyOnly })
}
export async function toReactSnippet(container: HTMLElement, sheerlyOnly: boolean): Promise<string> {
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
