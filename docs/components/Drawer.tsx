import { type Component } from '../registry.tsx'
import { CloseIcon, Logo } from './icons.tsx'
import { IconButton } from './IconButton.tsx'
import { NavList } from './NavList.tsx'

/**
 * Floating nav drawer, opened by the topbar hamburger. Used whenever the
 * sidebar is hidden (medium + compact). `fixed` keeps it out of the grid flow;
 * `pointer-events-none` on the wrapper lets the closed state not block clicks.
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
    <div className="pointer-events-none fixed inset-0 z-50 hidden data-[open=true]:max-[1100px]:block" data-open={dataOpen}>
      <div
        className="pointer-events-auto fixed inset-0 bg-black/40 opacity-0 transition-opacity duration-200 data-[open=true]:opacity-100"
        data-open={dataOpen}
        onClick={onClose}
      />
      <aside
        className="pointer-events-auto fixed inset-y-0 left-0 flex w-65 max-w-[82vw] -translate-x-full flex-col overflow-y-auto border-r border-border bg-background px-5 py-[18px] transition-transform duration-200 data-[open=true]:translate-x-0"
        data-open={dataOpen}
        role="dialog"
        aria-label="Components"
      >
        <div className="mb-5 flex items-center justify-between">
          <a href="./" className="text-foreground"><Logo /></a>
          <IconButton onClick={onClose} label="Close navigation"><CloseIcon /></IconButton>
        </div>
        <NavList components={components} activeSlug={activeSlug} onSelect={onSelect} />
      </aside>
    </div>
  )
}
