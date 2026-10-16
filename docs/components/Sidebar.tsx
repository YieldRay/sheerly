import { type Component } from '../registry.tsx'
import { Logo } from './icons.tsx'
import { NavList } from './NavList.tsx'

/** Wide-screen left sidebar: brand, component nav, footer. */
export function Sidebar({
  components,
  activeSlug,
  onSelect,
}: {
  components: Component[]
  activeSlug: string
  onSelect: (slug: string) => void
}) {
  return (
    <aside className="flex flex-col overflow-y-auto border-r border-border px-5 py-[22px] max-[1100px]:hidden">
      <a href="../" className="mb-7 text-foreground"><Logo /></a>
      <NavList components={components} activeSlug={activeSlug} onSelect={onSelect} />
      <p className="mt-6 text-xs leading-[18px] text-muted-foreground/60">
        Sheerly Docs<br />
        A CSS-only component library.
      </p>
    </aside>
  )
}
