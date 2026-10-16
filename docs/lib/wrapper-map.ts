// Builds the reverse map from `sheerly-*` class names back to the React
// wrapper components that produce them. It derives the map *from the actual
// library wrappers* (render each with no props, read its root tag + class), so
// it can never drift from `src/` — no hand-maintained table.
//
// A class can map to several components (e.g. `sheerly-dropdown-menu-item` is
// `DropdownMenuItem` when the tag is `button`, `DropdownMenuLinkItem` when `a`);
// the matches' `defaultTag` disambiguates during serialization.
//
// The build is lazy and always deferred to a macrotask (loadWrapperMap):
// createRoot + flushSync during a React render/commit is a no-op and yields an
// empty map, so it must never run inside a React lifecycle. Deferral makes any
// call site safe; memoization renders the wrapper library once.

import { createElement, type FC } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import * as W from '../../src/index'

export interface WrapperMatch {
  /** The exported wrapper component's name, e.g. `CardHeader`. */
  name: string
  /** The tag the wrapper renders by default (its `as ??` fallback). */
  defaultTag: string
  /** Every class the wrapper's root renders by default — scores the match. */
  classes: string[]
}

export type WrapperMap = Map<string, WrapperMatch[]>

function buildWrapperMap(): WrapperMap {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const root = createRoot(host)
  const byClass: WrapperMap = new Map()
  for (const [name, Comp] of Object.entries(W) as [string, FC][]) {
    if (typeof Comp !== 'function') continue
    try {
      flushSync(() => root.render(createElement(Comp)))
    } catch {
      continue // a wrapper that needs props to render contributes nothing
    }
    const rootEl = host.firstElementChild
    if (!rootEl) continue
    const classes = (rootEl.className ?? '').split(/\s+/).filter(Boolean)
    for (const cls of classes) {
      if (!cls.startsWith('sheerly-')) continue
      const matches = byClass.get(cls) ?? []
      matches.push({ name, defaultTag: rootEl.tagName.toLowerCase(), classes })
      byClass.set(cls, matches)
    }
  }
  root.unmount()
  host.remove()
  return byClass
}

let pending: Promise<WrapperMap> | null = null

/** Loads the wrapper map on first call (async so the build leaves the React task). */
export function loadWrapperMap(): Promise<WrapperMap> {
  pending ??= new Promise((resolve) => setTimeout(() => resolve(buildWrapperMap()), 0))
  return pending
}
