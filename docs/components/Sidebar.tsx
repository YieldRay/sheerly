import { type Component } from '../registry.tsx'
import { type SnippetLang } from './CodePanel.tsx'
import { Logo } from './icons.tsx'
import { NavList } from './NavList.tsx'
import { Toggle } from './Toggle.tsx'

/** Wide-screen left sidebar: brand, component nav, dark-mode toggle, footer. */
export function Sidebar({
  components,
  activeSlug,
  onSelect,
  dark,
  onToggleDark,
  lang,
  onToggleLang,
  sheerlyOnly,
  onToggleSheerlyOnly,
}: {
  components: Component[]
  activeSlug: string
  onSelect: (slug: string) => void
  dark: boolean
  onToggleDark: (v: boolean) => void
  lang: SnippetLang
  onToggleLang: (v: SnippetLang) => void
  sheerlyOnly: boolean
  onToggleSheerlyOnly: (v: boolean) => void
}) {
  return (
    <aside className="flex flex-col overflow-y-auto border-r border-docs-border px-5 py-[22px] max-[1100px]:hidden">
      <a href="../" className="mb-7 text-docs-fg"><Logo /></a>
      <NavList components={components} activeSlug={activeSlug} onSelect={onSelect} />
      <div className="mt-6 flex flex-col gap-3.5">
        <div className="flex items-center gap-2.5 text-[13px] text-docs-muted">
          <Toggle id="srv-dark" on={dark} onChange={onToggleDark} />
          <label htmlFor="srv-dark" className="cursor-pointer">Dark mode</label>
        </div>
        <div className="flex items-center gap-2.5 text-[13px] text-docs-muted">
          <Toggle id="srv-react" on={lang === 'react'} onChange={(v) => onToggleLang(v ? 'react' : 'html')} />
          <label htmlFor="srv-react" className="cursor-pointer">React code</label>
        </div>
        <div className="flex items-center gap-2.5 text-[13px] text-docs-muted">
          <Toggle id="srv-sheerly" on={sheerlyOnly} onChange={onToggleSheerlyOnly} />
          <label htmlFor="srv-sheerly" className="cursor-pointer">sheerly-* only</label>
        </div>
        <p className="text-xs leading-[18px] text-docs-faint">
          Sheerly Docs<br />
          <span className="text-docs-faint">A CSS-only component library.</span>
        </p>
      </div>
    </aside>
  )
}
