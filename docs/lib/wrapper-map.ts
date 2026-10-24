// Inspect the hookless wrappers directly; no React root or mounted DOM needed.

import { createElement, isValidElement, type ReactNode } from 'react'
import * as W from '../../src/index'

export type PropKind = 'boolean' | 'number' | 'string' | 'other'
export type PropSchema = Record<string, PropKind>

export interface PropMetadata {
  schemas: PropSchema[]
  elements: Record<string, number>
  wrappers: Record<string, number>
}

declare const __SHEERLY_SNIPPET_PROPS__: PropMetadata

const metadata = __SHEERLY_SNIPPET_PROPS__

type Wrapper = (props: Record<string, unknown>) => ReactNode

export interface PropRoute {
  prop: string
  attribute: string
  selector: string
  classes?: string[]
}

export interface WrapperMatch {
  /** The exported wrapper component's name, e.g. `CardHeader`. */
  name: string
  /** The tag the wrapper renders by default (its `as ??` fallback). */
  defaultTag: string
  /** Every class the wrapper's root renders by default — scores the match. */
  classes: string[]
  /** Attributes supplied by the wrapper rather than the consumer. */
  attributes: Record<string, string>
  props: PropSchema
  routes: PropRoute[]
  generated: string[]
}

export type WrapperMap = Map<string, WrapperMatch[]>

// Symbolic props expose forwarding/renaming without component-specific rules.
function inspectWrapper(Comp: Wrapper, props: PropSchema) {
  const marker = createElement('span', { 'data-snippet-child': '' })
  const probes = Object.fromEntries(Object.keys(props).filter((p) => p !== 'as').map((p) => [p, `__snippet_${p}__`]))
  const routes: PropRoute[] = [], generated: string[] = []
  const visit = (node: ReactNode, selector = '') => {
    if (!isValidElement<Record<string, unknown>>(node) || node === marker || typeof node.type !== 'string') return
    for (const [attribute, value] of Object.entries(node.props)) {
      if (attribute === 'children' || typeof value !== 'string') continue
      for (const [prop, token] of Object.entries(probes)) {
        if (value === token || (attribute === 'className' && value.split(/\s+/).includes(token))) {
          routes.push({ prop, attribute, selector, classes: attribute === 'className' ? value.split(/\s+/).filter((c) => c !== token) : undefined })
        }
      }
    }
    const counts: Record<string, number> = {}
    const children = [node.props.children].flat(Infinity) as ReactNode[]
    for (const child of children) {
      if (!isValidElement(child) || child === marker || typeof child.type !== 'string') continue
      const index = counts[child.type] = (counts[child.type] ?? 0) + 1
      const path = `${selector || ':scope'} > ${child.type}:nth-of-type(${index})`
      if (!selector) generated.push(path)
      visit(child, path)
    }
  }
  visit(Comp({ ...probes, children: marker }))
  return { routes, generated }
}

function buildWrapperMap(): WrapperMap {
  const byClass: WrapperMap = new Map()
  for (const [name, Comp] of Object.entries(W) as [string, Wrapper][]) {
    if (typeof Comp !== 'function') continue
    const node = Comp({})
    if (!isValidElement<Record<string, unknown>>(node) || typeof node.type !== 'string') continue
    const classes = String(node.props.className ?? '').split(/\s+/).filter(Boolean)
    const props = { ...metadata.schemas[1], ...metadata.schemas[metadata.wrappers[name]] }
    const attributes = Object.fromEntries(Object.entries(node.props)
      .filter(([key, value]) => key !== 'children' && value != null && value !== false && typeof value !== 'function')
      .map(([key, value]) => [key.replace(/-/g, '').toLowerCase(), value === true && props[key] === 'boolean' ? '' : String(value)]))
    const match = { name, defaultTag: node.type, classes, attributes, props, ...inspectWrapper(Comp, props) }
    for (const cls of classes) {
      if (!cls.startsWith('sheerly-')) continue
      const matches = byClass.get(cls) ?? []
      matches.push(match)
      byClass.set(cls, matches)
    }
  }
  return byClass
}

let map: WrapperMap | undefined

export function loadWrapperMap(): WrapperMap {
  return map ??= buildWrapperMap()
}
