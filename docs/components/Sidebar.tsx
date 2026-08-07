import { type Component } from '../registry.tsx'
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
}: {
  components: Component[]
  activeSlug: string
  onSelect: (slug: string) => void
  dark: boolean
  onToggleDark: (v: boolean) => void
}) {
  return (
    <aside className="flex flex-col overflow-y-auto border-r border-docs-border px-5 py-[22px] max-[900px]:hidden">
      <a href="../" className="mb-7 text-docs-fg"><Logo /></a>
      <NavList components={components} activeSlug={activeSlug} onSelect={onSelect} />
      <div className="mt-6 flex flex-col gap-3.5">
        <div className="flex items-center gap-2.5 text-[13px] text-docs-muted">
          <Toggle on={dark} onChange={onToggleDark} />
          <span>Dark mode</span>
        </div>
        <p className="text-xs leading-[18px] text-docs-faint">
          Sheerly Docs<br />
          <span className="text-docs-faint">A CSS-only component library.</span>
        </p>
      </div>
    </aside>
  )
}
