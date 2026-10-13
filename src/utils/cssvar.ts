// Reads and writes a CSS custom property on one element, re-rendering when it
// changes. A custom property fires no event, so the subscription is a
// MutationObserver over the element and its ancestors: inline writes land on the
// element itself, while theme flips (`.dark`) land on an ancestor and change the
// value the element inherits.

import { useCallback, useEffect, useLayoutEffect, useRef, useSyncExternalStore } from 'react'

// Write before the first paint, where there is a DOM to write to; the server
// keeps the plain effect, which never runs and never warns.
const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect

/**
 * Track a custom property on a ref'd element. `value` is the computed CSS value
 * — inherited, theme-scoped, `var()`-substituted, and including a registered
 * property's `initial-value` — so CSS stays the source of truth.
 *
 * `initValue` sets the property inline as soon as the element exists, and again
 * whenever it changes. Passing `''` instead removes the inline value, and leaving
 * `initValue` undefined leaves the element's style untouched: either way CSS
 * decides. Afterwards `set(value)` writes the inline value, while `set('')` and
 * `set(null)` remove it.
 *
 * The server snapshot is `initValue`, the string the element carries after the
 * first client commit, so the server HTML and the hydration render agree —
 * reading `getComputedStyle` during the first render is what would mismatch.
 *
 * The generic names the element type, as with `useRef`: `useCSSVar<HTMLDivElement>('--x')`.
 */
export function useCSSVar<El extends HTMLElement = HTMLElement>(varName: `--${string}`, initValue?: string) {
  const ref = useRef<El>(null)

  useBeforePaint(() => {
    const el = ref.current
    if (!el || initValue === undefined) return
    if (initValue) el.style.setProperty(varName, initValue)
    else el.style.removeProperty(varName)
  }, [varName, initValue])

  // Only DOM attribute changes are observable: a property that moves because of
  // a media query or a newly inserted stylesheet produces no mutation.
  const subscribe = useCallback((notify: () => void) => {
    const el = ref.current
    if (!el) return () => {}
    const observer = new MutationObserver(notify)
    for (let node: Element | null = el; node; node = node.parentElement) {
      observer.observe(node, { attributes: true, attributeFilter: ['style', 'class'] })
    }
    return () => observer.disconnect()
  }, [])

  const value = useSyncExternalStore(
    subscribe,
    () => {
      const el = ref.current
      return el ? getComputedStyle(el).getPropertyValue(varName).trim() : (initValue ?? '')
    },
    () => initValue ?? '',
  )

  const set = useCallback(
    (next: string | null) => {
      const el = ref.current
      if (!el) return
      // An empty value clears our inline override rather than writing one, which
      // hands the property back to CSS.
      if (next) el.style.setProperty(varName, next)
      else el.style.removeProperty(varName)
    },
    [varName],
  )

  return { ref, value, set }
}
