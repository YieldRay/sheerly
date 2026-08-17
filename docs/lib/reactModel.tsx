// Builds the reverse map from `sheerly-*` class names back to the React
// wrapper components that produce them. It derives the map *from the actual
// library wrappers* (render each with no props, read its root tag + class), so
// it can never drift from `src/` — no hand-maintained table.
//
// A class can map to several components (e.g. `sheerly-dropdown-menu-item` is
// `DropdownMenuItem` when the tag is `button`, `DropdownMenuLinkItem` when `a`);
// the candidates' `defaultTag` disambiguates during serialization.
//
// The model is built ONCE, eagerly, at module scope. Building it lazily from
// inside a React lifecycle doesn't work — a second `createRoot` + `flushSync`
// render doesn't commit while React's own root is mid-render. Eager module
// scope runs at import time, before the app renders, so it's safe.

import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import type { FC } from 'react'
import * as W from '../../src/index'

export interface ReactCandidate {
  /** The exported wrapper component's name, e.g. `CardHeader`. */
  name: string
  /** The tag the wrapper renders by default (its `as ??` fallback). */
  defaultTag: string
}

export interface ReactModel {
  byClass: Map<string, ReactCandidate[]>
}

function build(): ReactModel {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const root = createRoot(host)
  const byClass = new Map<string, ReactCandidate[]>()
  for (const [name, Comp] of Object.entries(W) as [string, FC][]) {
    if (typeof Comp !== 'function') continue
    try {
      flushSync(() => root.render(<Comp />))
    } catch {
      continue // a wrapper that needs props to render contributes nothing
    }
    const el = host.firstElementChild
    if (!el) continue
    for (const c of (el.className ?? '').split(/\s+/)) {
      if (!c.startsWith('sheerly-')) continue
      const arr = byClass.get(c) ?? []
      arr.push({ name, defaultTag: el.tagName.toLowerCase() })
      byClass.set(c, arr)
    }
  }
  root.unmount()
  host.remove()
  return { byClass }
}

export const reactModel: ReactModel = build()
