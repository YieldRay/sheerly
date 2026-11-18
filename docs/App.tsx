import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { parseAsString, parseAsStringLiteral, useQueryState, useQueryStates } from 'nuqs'
import * as registry from './registry.tsx'
import { type Component, type State, type StateProxy } from './registry.tsx'
import { useSnippet } from './lib/snippet.ts'
import { type SnippetLang } from './components/CodePanel.tsx'
import { Sidebar } from './components/Sidebar.tsx'
import { Drawer } from './components/Drawer.tsx'
import { Topbar } from './components/Topbar.tsx'
import { CodePanel } from './components/CodePanel.tsx'
import { PropsPanel } from './components/PropsPanel.tsx'
import {
  DARK_STORAGE_KEY,
  THEME_STORAGE_KEY,
  applyColorScheme,
  applyTheme,
  resolveThemeName,
} from './theme.ts'

const components: Component[] = Object.values(registry).filter(
  (v): v is Component =>
    typeof v === 'object' && v !== null && 'slug' in v && 'name' in v && 'render' in v,
)

const SLUGS = components.map((c) => c.slug)
const CONTROL_PARSERS = Object.fromEntries(components.flatMap((c) => c.controls.map(({ key }) => [key, parseAsString])))

function readFlag(value: string | null): boolean {
  return value === '1'
}

function writeFlag(value: boolean): string {
  return value ? '1' : '0'
}

function readLang(value: string | null): SnippetLang {
  return value === 'react' ? 'react' : 'html'
}

function writeDark(value: boolean | null): string {
  return value === null ? '' : value ? '1' : '0'
}

function useSystemDark(): boolean {
  const [sysDark, setSysDark] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => setSysDark(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return sysDark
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
      const encoded = encode(next)
      if (encoded === '') localStorage.removeItem(key)
      else localStorage.setItem(key, encoded)
    } catch {
      /* storage unavailable */
    }
  }, [key, encode])

  return [value, update]
}

function useComponentState(active: Component) {
  // Cleanup shares nuqs' URL queue with edits and navigation.
  const [rawState, setState] = useQueryStates(CONTROL_PARSERS)
  const state = useMemo<State>(() => {
    const result: State = {}
    for (const c of active.controls) {
      const raw = rawState[c.key]
      const valid = raw !== null && (c.type !== 'select' || c.options.some((o) => o.value === raw))
      const value = valid ? raw : c.default
      if (value !== undefined) result[c.key] = value
    }
    return result
  }, [active, rawState])
  const setProp = useCallback((key: string, value: string | null) => {
    const control = active.controls.find((c) => c.key === key)
    return setState({ [key]: control?.type === 'select' && value === '' ? null : value })
  }, [active, setState])

  // Presence is boolean state; other controls retain their string values.
  const proxy = useMemo<StateProxy>(() => {
    const types = Object.fromEntries(active.controls.map((c) => [c.key, c.type]))
    return new Proxy(state, {
      get: (target, key: string) => types[key] === 'boolean' ? key in target : target[key],
      set(_t, key: string, value: unknown) {
        const next = types[key] === 'boolean' ? (value ? '' : null)
          : value == null ? null : String(value)
        setProp(key, next)
        return true
      },
    })
  }, [active, state, setProp])

  useEffect(() => {
    const stale = Object.keys(rawState).filter((key) => {
      if (rawState[key] === null) return false
      const control = active.controls.find((c) => c.key === key)
      return !control || (control.type === 'select' && !control.options.some((o) => o.value === rawState[key]))
    })
    if (stale.length) setState(Object.fromEntries(stale.map((key) => [key, null])))
  }, [active, rawState, setState])

  const node = useMemo(() => active.render(proxy), [active, proxy])
  return { state, setProp, node }
}

export function App() {
  const sysDark = useSystemDark()
  const [darkOverride, setDarkOverride] = useStoredPreference<boolean | null>(
    DARK_STORAGE_KEY,
    null,
    (v) => (v === '1' ? true : v === '0' ? false : null),
    writeDark,
  )
  const dark = darkOverride ?? sysDark
  const setDark = useCallback((next: boolean) => {
    setDarkOverride(next === sysDark ? null : next)
  }, [setDarkOverride, sysDark])
  const [theme, setTheme] = useStoredPreference(THEME_STORAGE_KEY, 'default', resolveThemeName)
  const [sheerlyOnly, setSheerlyOnly] = useStoredPreference('sheerly-only', false, readFlag, writeFlag)
  const [lang, setLang] = useStoredPreference<SnippetLang>('sheerly-snippet-lang', 'html', readLang)
  const [activeSlug, select] = useQueryState('@', parseAsStringLiteral(SLUGS).withDefault(SLUGS[0]))
  const active = components.find((c) => c.slug === activeSlug) ?? components[0]
  const { state, setProp, node } = useComponentState(active)
  const stageRef = useRef<HTMLDivElement>(null)
  const snippet = useSnippet(stageRef, node, lang, sheerlyOnly)

  useEffect(() => {
    applyColorScheme(darkOverride, sysDark)
    applyTheme(theme)
  }, [darkOverride, sysDark, theme])

  const idx = components.findIndex((c) => c.slug === activeSlug)
  const go = (delta: number) => select(components[(idx + delta + components.length) % components.length].slug)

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

        <div className="sheerly-scrollbar flex-1 overflow-auto p-10 max-[900px]:px-5 max-[900px]:py-8 contain-paint">
          <div key={active.slug} className="min-h-full flex items-center justify-center" ref={stageRef}>{node}</div>
        </div>

        <CodePanel
          filename={`${active.slug}.${lang === 'html' ? 'html' : 'tsx'}`}
          snippet={snippet}
          lang={lang}
        />
      </main>

      <PropsPanel active={active} state={state} onSetProp={setProp} />
    </div>
  )
}
