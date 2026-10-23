import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '../../src/index'
import { type Component } from '../registry.tsx'

/** Vertical list of component nav buttons, shared by the sidebar and drawer. */
export function NavList({
  components,
  activeSlug,
  onSelect,
  closeTarget,
}: {
  components: Component[]
  activeSlug: string
  onSelect: (slug: string) => void
  closeTarget?: string
}) {
  return (
    <nav aria-label="Components" className="docs-nav-list">
      <SidebarMenu>
        {components.map((c) => (
          <SidebarMenuItem key={c.slug}>
            <SidebarMenuButton
              as="button"
              type="button"
              aria-current={c.slug === activeSlug ? 'page' : undefined}
              commandfor={closeTarget}
              command={closeTarget ? 'close' : undefined}
              onClick={() => onSelect(c.slug)}
            >
              <span>{c.name}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </nav>
  )
}
