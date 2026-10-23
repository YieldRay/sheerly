import { Sidebar as SheerlySidebar, SidebarContent, SidebarFooter, SidebarHeader } from '../../src/index'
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
    <SheerlySidebar className="docs-sidebar">
      <SidebarHeader>
        <a href="../" aria-label="Sheerly home" className="text-foreground"><Logo /></a>
      </SidebarHeader>
      <SidebarContent className="sheerly-scrollbar">
        <NavList components={components} activeSlug={activeSlug} onSelect={onSelect} />
      </SidebarContent>
      <SidebarFooter>
        <p className="text-xs leading-[18px] text-muted-foreground">
          Sheerly Docs<br />
          A CSS-only component library.
        </p>
      </SidebarFooter>
    </SheerlySidebar>
  )
}
