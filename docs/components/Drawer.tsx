import { Sheet, SheetBody, SheetClose, SheetHeader, SheetTitle } from '../../src/index'
import { type Component } from '../../src/utils/docs-kit.ts'
import { Logo } from './icons.tsx'
import { NavList } from './NavList.tsx'

/** Native modal navigation: focus containment, Escape, and light-dismiss. */
export function Drawer({
  components,
  activeSlug,
  onSelect,
}: {
  components: Component[]
  activeSlug: string
  onSelect: (slug: string) => void
}) {
  return (
    <Sheet id="docs-navigation" data-side="left" closedby="any" aria-labelledby="docs-navigation-title" className="docs-drawer">
      <SheetClose commandfor="docs-navigation" command="close" aria-label="Close navigation" />
      <SheetHeader>
        <a href="../" aria-label="Sheerly home" className="text-foreground"><Logo /></a>
        <SheetTitle id="docs-navigation-title" className="sr-only">Components</SheetTitle>
      </SheetHeader>
      <SheetBody className="sheerly-scrollbar">
        <NavList components={components} activeSlug={activeSlug} onSelect={onSelect} closeTarget="docs-navigation" />
      </SheetBody>
    </Sheet>
  )
}
