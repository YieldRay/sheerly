// Inspect the hookless wrappers directly; no React root or mounted DOM needed.

import { createElement, isValidElement, type ReactNode } from 'react'
import * as W from '../../src/index'
import type { PropMetadata, PropSchema } from '../../vite.config.doc.ts'

declare const __SHEERLY_SNIPPET_PROPS__: PropMetadata

const metadata = __SHEERLY_SNIPPET_PROPS__

type Wrapper = (props: Record<string, unknown>) => ReactNode

export interface PropRoute {
  prop: string
  attribute: string
  selector: string
}

export interface WrapperTarget {
  selector: string
  classes: string[]
  attributes: Record<string, string>
}

export interface WrapperMatch {
  name: string
  defaultTag: string
  classes: string[]
  props: PropSchema
  routes: PropRoute[]
  targets: WrapperTarget[]
  /** Where the wrapper spreads arbitrary native props. Empty selector means root. */
  forwardTo: string[]
}

export type WrapperMap = Map<string, WrapperMatch[]>

// Symbolic props expose forwarding/renaming without component-specific rules.
function inspectWrapper(Comp: Wrapper, props: PropSchema) {
  const marker = createElement('span', { 'data-snippet-child': '' })
  const restProp = 'data-snippet-rest'
  const probes = Object.fromEntries([...Object.keys(props).filter((p) => p !== 'as'), restProp].map((p) => [p, `__snippet_${p}__`]))
  const propByToken = new Map(Object.entries(probes).map(([prop, token]) => [token, prop]))
  const routes: PropRoute[] = []
  const targets: WrapperTarget[] = []
  const forwardTo: string[] = []
  const visit = (node: ReactNode, probing: boolean, selector = '') => {
    if (!isValidElement<Record<string, unknown>>(node) || node === marker || typeof node.type !== 'string') return
    if (probing) {
      for (const [attribute, value] of Object.entries(node.props)) {
        if (attribute === 'children' || typeof value !== 'string') continue
        const prop = propByToken.get(value) ?? (attribute === 'className' ? value.split(/\s+/).map((token) => propByToken.get(token)).find(Boolean) : undefined)
        if (prop === restProp) forwardTo.push(selector)
        else if (prop) routes.push({ prop, attribute, selector })
      }
    } else {
      targets.push({
        selector,
        classes: String(node.props.className ?? '').split(/\s+/).filter(Boolean),
        attributes: Object.fromEntries(Object.entries(node.props)
          .filter(([key, value]) => key !== 'children' && value != null && value !== false && typeof value !== 'function')
          .map(([key, value]) => [key.replace(/-/g, '').toLowerCase(), value === true && props[key] === 'boolean' ? '' : String(value)])),
      })
    }
    const counts: Record<string, number> = {}
    const children = [node.props.children].flat(Infinity) as ReactNode[]
    for (const child of children) {
      if (!isValidElement(child) || child === marker || typeof child.type !== 'string') continue
      const index = counts[child.type] = (counts[child.type] ?? 0) + 1
      const path = `${selector || ':scope'} > ${child.type}:nth-of-type(${index})`
      visit(child, probing, path)
    }
  }
  visit(Comp({ children: marker }), false)
  visit(Comp({ ...probes, children: marker }), true)
  return { routes, targets, forwardTo }
}

function buildWrapperMap(): WrapperMap {
  const byClass: WrapperMap = new Map()
  for (const [name, Comp] of Object.entries(W) as [string, Wrapper][]) {
    if (typeof Comp !== 'function' || !(name in metadata.wrappers)) continue
    const node = Comp({})
    if (!isValidElement<Record<string, unknown>>(node) || typeof node.type !== 'string') continue
    const classes = String(node.props.className ?? '').split(/\s+/).filter(Boolean)
    const props = { ...metadata.schemas[metadata.base], ...metadata.schemas[metadata.wrappers[name]] }
    const match = { name, defaultTag: node.type, classes, props, ...inspectWrapper(Comp, props) }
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
