import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { parseAsString, parseAsStringLiteral, useQueryState, useQueryStates, type SingleParserBuilder } from 'nuqs'
import * as registry from './registry.tsx'
import { type Component, type Control, type State } from './registry.tsx'

// All control values are strings (HTML has no other type). In the URL a key is
// either present (a string, possibly "") or absent — represented by null, which
// nuqs uses for "not in the query string". A "boolean" control is "" (on) or
// null (off). render() receives only the present keys.

// Collect every exported Component object from the registry module.
// Adding an `export const` in registry.tsx auto-surfaces it here.
const components: Component[] = Object.values(registry).filter(
  (v): v is Component =>
    typeof v === 'object' && v !== null && 'slug' in v && 'render' in v,
)

const LOGO = (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 13a8 8 0 0 1 16 0" />
    <path d="M4 13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2" />
    <path d="M9 16v2" />
    <path d="M15 16v2" />
  </svg>
)

const VOID_TAGS = new Set(['input', 'img', 'br', 'hr', 'source', 'track', 'wbr', 'col', 'area', 'base', 'embed', 'link', 'meta', 'param'])

/** Pretty-print a live DOM node into indented, HTML-source-like markup. */
function formatNode(node: Node, indent = 0): string {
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
    .map((a) => (a.value === '' ? a.name : `${a.name}="${a.value}"`))

  // Some states live as DOM *properties*, not attributes (React sets them that
  // way for controlled inputs). Reflect them back into the snippet so the code
  // matches what's on screen.
  if (el instanceof HTMLInputElement) {
    if ((el.type === 'checkbox' || el.type === 'radio') && el.checked && !el.hasAttribute('checked')) parts.push('checked')
    if (el.type === 'range' && !el.hasAttribute('value')) parts.push(`value="${el.value}"`)
  }
  if (el instanceof HTMLProgressElement && !el.hasAttribute('value')) parts.push(`value="${el.value}"`)
  if (el instanceof HTMLDetailsElement && el.open && !el.hasAttribute('open')) parts.push('open')

  const attrs = parts.join(' ')
  const open = attrs ? `<${tag} ${attrs}>` : `<${tag}>`

  if (VOID_TAGS.has(tag)) return pad + open.replace(/>$/, ' />')

  const children = Array.from(el.childNodes)
    .map((c) => formatNode(c, indent + 1))
    .filter(Boolean)

  if (children.length === 0) return `${pad}${open}</${tag}>`

  // Inline a single short text child on one line.
  if (children.length === 1 && el.childNodes[0].nodeType === Node.TEXT_NODE) {
    return `${pad}${open}${children[0].trim()}</${tag}>`
  }
  return `${pad}${open}\n${children.join('\n')}\n${pad}</${tag}>`
}

function serialize(container: HTMLElement): string {
  return Array.from(container.childNodes)
    .map((n) => formatNode(n, 0))
    .filter(Boolean)
    .join('\n')
}

function highlight(code: string): string {
  const esc = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  return esc
    .replace(/([\w-]+)=(&quot;|")(.*?)(&quot;|")/g, (_m, name, q1, val, q2) =>
      `<span class="tok-attr">${name}</span>=<span class="tok-str">${q1}${val}${q2}</span>`,
    )
    .replace(/(&lt;\/?)([\w-]+)/g, `$1<span class="tok-tag">$2</span>`)
}

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      className="ui-toggle"
      data-on={on ? 'true' : 'false'}
      onClick={() => onChange(!on)}
    >
      <span className="ui-toggle-thumb" />
    </button>
  )
}

function ControlField({ control, value, present, onChange }: {
  control: Control
  /** Current string value (falls back to the default when absent). */
  value: string
  /** Whether the attribute is currently set (relevant for boolean controls). */
  present: boolean
  /** For booleans, receives "" (on) or null (off); otherwise the raw string. */
  onChange: (v: string | null) => void
}) {
  return (
    <div className="ctl-row">
      <label className="ctl-label">{control.label}</label>
      <div className="ctl-input">
        {control.type === 'select' && (
          <select
            className="sheerly-select ctl-select"
            value={value}
            onChange={(e) => onChange(e.target.value)}
          >
            <button><selectedcontent></selectedcontent></button>
            {control.options!.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        )}
        {control.type === 'text' && (
          <input className="ui-text" type="text" value={value} onChange={(e) => onChange(e.target.value)} />
        )}
        {control.type === 'boolean' && (
          <Toggle on={present} onChange={(v) => onChange(v ? '' : null)} />
        )}
      </div>
    </div>
  )
}

const SLUGS = components.map((c) => c.slug)

export function App() {
  const [dark, setDark] = useState(false)
  const [copied, setCopied] = useState(false)
  const [snippet, setSnippet] = useState('')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const stageRef = useRef<HTMLDivElement>(null)

  // Active component synced to ?c=<slug>.
  const [activeSlug, setActiveSlug] = useQueryState(
    'c',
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

  const node = useMemo(() => active.render(state), [active, state])

  // After React commits the preview, read the real DOM back as the snippet.
  useLayoutEffect(() => {
    if (stageRef.current) setSnippet(serialize(stageRef.current))
  }, [node])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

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
    setDrawerOpen(false)
  }
  const go = (delta: number) =>
    select(components[(idx + delta + components.length) % components.length].slug)

  // null removes the key from the URL (attribute absent).
  const setProp = (key: string, value: string | null) =>
    setStateRaw({ [key]: value })

  const copy = () => {
    navigator.clipboard.writeText(snippet)
    setCopied(true)
    setTimeout(() => setCopied(false), 1200)
  }

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">{LOGO}</div>
        <nav className="nav">
          {components.map((c) => (
            <button
              key={c.slug}
              className="nav-item"
              data-active={c.slug === activeSlug ? 'true' : 'false'}
              onClick={() => select(c.slug)}
            >
              {c.name}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="darkmode-row">
            <Toggle on={dark} onChange={setDark} />
            <span>Dark mode</span>
          </div>
          <p className="meta">
            Sheerly Docs<br />
            <span>A CSS-only component library.</span>
          </p>
        </div>
      </aside>

      {/* Compact nav drawer (opened by the topbar hamburger). */}
      <div className="drawer-root" data-open={drawerOpen ? 'true' : 'false'}>
        <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)} />
        <aside className="drawer" role="dialog" aria-label="Components">
          <div className="drawer-head">
            <div className="brand">{LOGO}</div>
            <button className="icon-btn" onClick={() => setDrawerOpen(false)} aria-label="Close navigation">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
            </button>
          </div>
          <nav className="nav">
            {components.map((c) => (
              <button
                key={c.slug}
                className="nav-item"
                data-active={c.slug === activeSlug ? 'true' : 'false'}
                onClick={() => select(c.slug)}
              >
                {c.name}
              </button>
            ))}
          </nav>
        </aside>
      </div>

      {/* Center */}
      <main className="center">
        <div className="topbar">
          {/* Hamburger opens the component nav drawer (compact only). */}
          <button className="icon-btn topbar-menu" onClick={() => setDrawerOpen(true)} aria-label="Open navigation">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
          </button>
          <div className="nav-arrows">
            <button className="icon-btn" onClick={() => go(-1)} aria-label="Previous">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <button className="icon-btn" onClick={() => go(1)} aria-label="Next">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
            </button>
          </div>
          <span className="topbar-title">{active.name}</span>
          {/* Dark-mode toggle lives in the sidebar on wide screens; surface it
              in the topbar on compact where the sidebar is hidden. */}
          <div className="topbar-darkmode">
            <Toggle on={dark} onChange={setDark} />
          </div>
        </div>

        <div className="stage">
          {/* Live preview: React renders the component's JSX here directly. */}
          <div className="preview-mount" ref={stageRef}>{node}</div>
        </div>

        <div className="code-panel">
          <div className="code-head">
            <span className="code-file">{active.slug}.html</span>
            <button className="copy-btn" onClick={copy}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg>
              {copied ? 'Copied' : 'Copy snippet'}
            </button>
          </div>
          <pre className="code-body"><code dangerouslySetInnerHTML={{ __html: highlight(snippet) }} /></pre>
        </div>
      </main>

      {/* Right panel */}
      <aside className="panel">
        <h1 className="panel-title">{active.name}</h1>
        <p className="panel-desc">{active.description}</p>

        <div className="controls">
          {active.controls.map((c) => (
            <ControlField
              key={c.key}
              control={c}
              value={state[c.key] ?? c.default ?? ''}
              present={c.key in state}
              onChange={(v) => setProp(c.key, v)}
            />
          ))}
        </div>

        <table className="props">
          <thead>
            <tr>
              <th>Prop</th>
              <th>Type</th>
              <th>Default</th>
            </tr>
          </thead>
          <tbody>
            {active.props.map((p) => (
              <tr key={p.name}>
                <td className="prop-cell">
                  <code className="prop-name">{p.name}</code>
                  <span className="prop-desc">{p.desc}</span>
                </td>
                <td className="prop-type">{typeof p.type === 'function' ? p.type.name : p.type}</td>
                <td className="prop-default"><code>{p.default}</code></td>
              </tr>
            ))}
          </tbody>
        </table>
      </aside>
    </div>
  )
}
