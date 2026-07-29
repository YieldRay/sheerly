import { type Component } from '../registry.tsx'
import { CloseIcon, Logo } from './icons.tsx'
import { IconButton } from './IconButton.tsx'
import { NavList } from './NavList.tsx'

/**
 * Compact nav drawer, opened by the topbar hamburger. Hidden on wide screens
 * (the sidebar is used instead); only shown when open on compact.
 */
export function Drawer({
  open,
  onClose,
  components,
  activeSlug,
  onSelect,
}: {
  open: boolean
  onClose: () => void
  components: Component[]
  activeSlug: string
  onSelect: (slug: string) => void
}) {
  const dataOpen = open ? 'true' : 'false'
  return (
    <div className="relative z-50 hidden data-[open=true]:max-[900px]:block" data-open={dataOpen}>
      <div
        className="fixed inset-0 bg-black/40 opacity-0 transition-opacity duration-200 data-[open=true]:opacity-100"
        data-open={dataOpen}
        onClick={onClose}
      />
      <aside
        className="fixed inset-y-0 left-0 flex w-65 max-w-[82vw] -translate-x-full flex-col overflow-y-auto border-r border-docs-border bg-docs-bg px-5 py-[18px] transition-transform duration-200 data-[open=true]:translate-x-0"
        data-open={dataOpen}
        role="dialog"
        aria-label="Components"
      >
        <div className="mb-5 flex items-center justify-between">
          <a href="./" className="text-docs-fg"><Logo /></a>
          <IconButton onClick={onClose} label="Close navigation"><CloseIcon /></IconButton>
        </div>
        <NavList components={components} activeSlug={activeSlug} onSelect={onSelect} />
      </aside>
    </div>
  )
}
