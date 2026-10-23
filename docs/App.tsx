import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { parseAsString, parseAsStringLiteral, useQueryState, useQueryStates, type SingleParserBuilder } from 'nuqs'
import * as registry from './registry.tsx'
import { type Component, type ControlType, type State, type StateProxy } from './registry.tsx'
import { toHtmlSnippet, toReactSnippet } from './lib/snippet.ts'
import { type SnippetLang } from './components/CodePanel.tsx'
import { Sidebar } from './components/Sidebar.tsx'
import { Drawer } from './components/Drawer.tsx'
import { Topbar } from './components/Topbar.tsx'
import { CodePanel } from './components/CodePanel.tsx'
import { PropsPanel } from './components/PropsPanel.tsx'

// All control values are strings (HTML has no other type). In the URL a key is
// either present (a string, possibly "") or absent — represented by null, which
// nuqs uses for "not in the query string". A "boolean" control is "" (on) or
// null (off). render() receives only the present keys.

// Collect every exported Component object from the registry module.
// Adding an `export const` in registry.tsx auto-surfaces it here.
const components: Component[] = Object.values(registry).filter(
  (v): v is Component =>
    typeof v === 'object' && v !== null && 'slug' in v && 'name' in v && 'render' in v,
)

const SLUGS = components.map((c) => c.slug)

function readTheme(value: string | null): string {
  const available = Array.from(document.querySelectorAll<HTMLLinkElement>('link[data-theme-name]'))
    .some((link) => link.dataset.themeName === value)
  return value && available ? value : 'default'
}

function readFlag(value: string | null): boolean {
  return value === '1'
}

function writeFlag(value: boolean): string {
  return value ? '1' : '0'
}

function readLang(value: string | null): SnippetLang {
  return value === 'react' ? 'react' : 'html'
}

function useStoredPreference<T>(
  key: string,
  fallback: T,
  decode: (value: string | null) => T,
  encode: (value: T) => string = String,
): [T, (value: T) => void] {
  const [value, setValue] = useState<T>(() => {
    try {
      return decode(localStorage.getItem(key))
    } catch {
      return fallback
    }
  })

  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key !== key && event.key !== null) return
      try {
        if (event.storageArea === localStorage) setValue(decode(localStorage.getItem(key)))
      } catch {
        /* storage unavailable */
      }
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [key, decode])

  const update = useCallback((next: T) => {
    setValue(next)
    // Write only local changes; restoring or syncing must not overwrite another tab.
    try {
      localStorage.setItem(key, encode(next))
    } catch {
      /* storage unavailable */
    }
  }, [key, encode])

  return [value, update]
}

export function App() {
  const [dark, setDark] = useStoredPreference('sheerly-dark', false, readFlag, writeFlag)
  const [theme, setTheme] = useStoredPreference('sheerly-theme', 'default', readTheme)
  const [copied, setCopied] = useState(false)
  const [snippet, setSnippet] = useState('')
  const [sheerlyOnly, setSheerlyOnly] = useStoredPreference('sheerly-only', false, readFlag, writeFlag)
  const [lang, setLang] = useStoredPreference<SnippetLang>('sheerly-snippet-lang', 'html', readLang)
  const stageRef = useRef<HTMLDivElement>(null)

  // Active component synced to ?@=<slug>.
  const [activeSlug, setActiveSlug] = useQueryState(
    '@',
    parseAsStringLiteral(SLUGS).withDefault(SLUGS[0]),
  )

  const active = useMemo<Component>(
    () => components.find((c) => c.slug === activeSlug) ?? components[0],
    [activeSlug],
  )

  // Each control of the active component is synced to its own query key.
  // Only non-default values appear in the URL, keeping it clean & shareable.
  // Every control maps to a plain string parser. No withDefault: an absent
  // value stays null (not in the URL), and the declared default is applied at
  // read time, so the query string only ever holds non-default values.
  const parsers = useMemo(() => {
    const map: Record<string, SingleParserBuilder<string>> = {}
    for (const ctl of active.controls) map[ctl.key] = parseAsString
    return map
  }, [active])
  const [rawState, setStateRaw] = useQueryStates(parsers)

  // Build the presence-based State render() consumes: a key present (incl. "")
  // means the attribute is set; absent means omitted. A null query value falls
  // back to the control's declared default (which may itself be absent).
  const state = useMemo<State>(() => {
    const s: State = {}
    for (const ctl of active.controls) {
      const v = rawState[ctl.key] ?? ctl.default
      if (v !== undefined) s[ctl.key] = v
    }
    return s
  }, [active, rawState])

  // null removes the key from the URL (attribute absent).
  const setProp = useCallback(
    (key: string, value: string | null) => setStateRaw({ [key]: value }),
    [setStateRaw],
  )

  // A live Proxy over `state`, indexed by control key. The control *type*
  // decides coercion so render() can read/write naturally (no `in`/`?? ''`).
  //   get: boolean → a real `boolean` (present == true), for HTML boolean attrs
  //        (`disabled={state.disabled}`). select/text → the string value, or
  //        `undefined` when absent so the attribute is omitted. Any value key a
  //        controlled input relies on always has a declared default, so it's
  //        present in `state` and never reads back undefined.
  //   set: boolean → true keeps present (""), false/null deletes; string sets;
  //        null deletes.
  const proxy = useMemo<StateProxy>(() => {
    const typeOf: Record<string, ControlType> = {}
    for (const c of active.controls) typeOf[c.key] = c.type
    return new Proxy({} as StateProxy, {
      get(_t, key: string) {
        const present = key in state
        if (typeOf[key] === 'boolean') return present
        return present ? state[key] : undefined
      },
      has(_t, key: string) {
        return key in state
      },
      set(_t, key: string, value: unknown) {
        if (typeOf[key] === 'boolean') {
          setProp(key, value ? '' : null)
        } else if (typeOf[key] === 'select') {
          // A select's "" option means "unset" → remove the attribute entirely.
          setProp(key, value == null || value === '' ? null : String(value))
        } else {
          setProp(key, value == null ? null : String(value))
        }
        return true
      },
    })
  }, [active, state, setProp])

  const node = useMemo(() => active.render(proxy), [active, proxy])

  // After React commits the preview, read the real DOM back as the snippet
  // (HTML form, or React wrapper-component form derived from the same DOM).
  useLayoutEffect(() => {
    if (!stageRef.current) return
    if (lang === 'html') {
      setSnippet(toHtmlSnippet(stageRef.current, sheerlyOnly))
      return
    }
    // The wrapper map loads lazily on first use; skip stale resolutions.
    let stale = false
    toReactSnippet(stageRef.current, sheerlyOnly).then((s) => {
      if (!stale) setSnippet(s)
    })
    return () => { stale = true }
  }, [node, sheerlyOnly, lang])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  // Theme overrides are conditional stylesheets in index.html; enable the selected one.
  useEffect(() => {
    document.querySelectorAll<HTMLLinkElement>('link[data-theme-name]').forEach((link) => {
      link.disabled = link.dataset.themeName !== theme
    })
  }, [theme])

  // When the active component changes, clear the previous component's control
  // keys from the URL so they don't linger (nuqs only manages current keys).
  const prevControls = useRef<string[]>([])
  useEffect(() => {
    const stale = prevControls.current.filter(
      (k) => !active.controls.some((c) => c.key === k),
    )
    if (stale.length) {
      const url = new URL(window.location.href)
      for (const k of stale) url.searchParams.delete(k)
      window.history.replaceState(window.history.state, '', url)
    }
    prevControls.current = active.controls.map((c) => c.key)
  }, [active])

  const idx = components.findIndex((c) => c.slug === activeSlug)
  const select = (slug: string) => {
    setActiveSlug(slug)
  }
  const go = (delta: number) =>
    select(components[(idx + delta + components.length) % components.length].slug)

  const copy = () => {
    navigator.clipboard.writeText(snippet)
    setCopied(true)
    setTimeout(() => setCopied(false), 1200)
  }

  return (
    <div className="grid h-screen grid-cols-[220px_1fr_480px] overflow-hidden font-sans text-foreground max-[1100px]:grid-cols-[1fr_480px] max-[900px]:h-auto max-[900px]:min-h-screen max-[900px]:grid-cols-1 max-[900px]:overflow-visible">
      <Sidebar
        components={components}
        activeSlug={activeSlug}
        onSelect={select}
      />

      <Drawer
        components={components}
        activeSlug={activeSlug}
        onSelect={select}
      />

      {/* Center. min-w-0 lets this grid track shrink below its content (the
          wide, non-wrapping code snippet) so it doesn't force app-wide
          overflow-x; the code body scrolls internally instead. */}
      <main className="flex min-w-0 flex-col overflow-hidden max-[900px]:overflow-visible">
        <Topbar
          title={active.name}
          onPrev={() => go(-1)}
          onNext={() => go(1)}
          dark={dark}
          onToggleDark={setDark}
          theme={theme}
          onThemeChange={setTheme}
          lang={lang}
          onToggleLang={setLang}
          sheerlyOnly={sheerlyOnly}
          onToggleSheerlyOnly={setSheerlyOnly}
        />

        <div className="sheerly-scrollbar flex-1 overflow-auto p-10 max-[900px]:px-5 max-[900px]:py-8">
          {/* Live preview: React renders the component's JSX here directly. */}
          <div className="min-h-full flex items-center justify-center"  ref={stageRef}>{node}</div>
        </div>

        <CodePanel
          filename={`${active.slug}.${lang === 'html' ? 'html' : 'tsx'}`}
          snippet={snippet}
          lang={lang}
          copied={copied}
          onCopy={copy}
        />
      </main>

      <PropsPanel active={active} state={state} onSetProp={setProp} />
    </div>
  )
}
