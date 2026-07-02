import { type Component } from '../registry.tsx'

/** Vertical list of component nav buttons, shared by the sidebar and drawer. */
export function NavList({
  components,
  activeSlug,
  onSelect,
}: {
  components: Component[]
  activeSlug: string
  onSelect: (slug: string) => void
}) {
  return (
    <nav className="flex flex-1 flex-col gap-0.5">
      {components.map((c) => (
        <button
          key={c.slug}
          className="cursor-pointer border-0 bg-transparent p-0 text-left font-sans text-sm leading-[26px] text-docs-faint transition-colors duration-100 hover:text-docs-muted data-[active=true]:font-medium data-[active=true]:text-docs-fg"
          data-active={c.slug === activeSlug ? 'true' : 'false'}
          onClick={() => onSelect(c.slug)}
        >
          {c.name}
        </button>
      ))}
    </nav>
  )
}
