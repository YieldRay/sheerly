# AGENTS.md

Sheerly is **CSS-only**: `--sheerly-*` tokens and `.sheerly-*` classes style native HTML. The library has no Tailwind, shadcn runtime, or component JS; optional React wrappers are hookless. The docs app may use React hooks and Tailwind.

Target **latest Chrome only**, so use bleeding-edge CSS freely (`@starting-style`, `appearance: base-select`, nesting, `field-sizing`, anchor positioning, `::scroll-marker`, `interestfor`, invoker commands).

## Layout

- `src/root.css`: tokens only; light `:root`, dark `.dark`. Names mirror shadcn with a `--sheerly-` prefix; default shadows match Tailwind's scale.
- `src/root.{theme}.css`: token overrides imported **after** `index.css`, including fonts, spacing, radius, shadows, and colors.
- `src/{component}.css` + `.tsx`: colocated stylesheet and wrapper; exported through `src/index.css` and `src/index.ts`.
- `src/types.d.ts`: shared React augmentations for modern HTML. Keep reachable from the published type entry and free of Vite dependencies.
- `show-case.html`: static component demos; `style.html`: live token reference.

## CSS conventions

- Each `src/{component}.css` opens with a usage header — the source of truth for that component's markup contract (required children, attributes, parts). Keep it current.
- `.sheerly-{component}`, parts `.sheerly-{component}-{part}`. Variants/sizes via `data-variant`/`data-size`; the default needs **no** attribute.
- Geometry uses `calc(var(--sheerly-spacing) * N)`; fonts use tokens. Scope `box-sizing: border-box` to components that need it; the library's only global output is tokens.
- **Tag-independent visuals**: normalize native defaults in each component/part's CSS for supported tag substitutions (button/link surfaces, heading/paragraph text, lists, and hr separators). Use explicit class groups and property resets before component styling; preserve dedicated native-control styling and focus visibility. No global/prefix-selector reset, blanket `all: unset`, or dependency on consumer resets. Wrappers remain markup-only; consumers choose valid HTML and behavior attributes.
- **Minimal resets**: reset only native defaults that affect the component's visuals; reuse its existing declarations and group shared properties locally. Do not copy exhaustive text-inheritance resets or reset text on purely visual parts. Compare minified and gzip CSS sizes when expanding resets.
- **Reset verification**: compare computed styles across default and supported alternative tags in Chrome with only library CSS, without docs resets or Tailwind Preflight; check unclassed elements and native controls remain unchanged.
- State uses **native selectors first** (`:checked`, `:open`, `[hidden]`, `:disabled`), with `data-state`/`aria-*` aliases. ARIA alone does not disable native activation; use `disabled` or `inert` where appropriate.
- Built-in glyphs use masked CSS `::before`/`::after`; consumer icons may use SVG children. Conditional glyphs key off `:empty`, so children override them.
- Floating layers use **popover + anchor positioning**: `popover="hint"` + `interestfor` for hover, invoker commands for click. Wrappers scope **`--sheerly-anchor-{component}`**; a unique inline anchor needs no wrapper.
- Placement uses inline `--sheerly-position-area` (`as CSSProperties` in JSX); gap uses `--sheerly-side-offset`. Surfaces are borderless: outer `foreground/10%` ring + shadow `-md` (`-lg` for submenus/sheets); small lifts use `-sm`/`-xs`.
- `aria-invalid` adds destructive border/ring; `aria-expanded` gives buttons a pressed look. `data-icon="inline-start" | "inline-end"` on an SVG tightens padding on that side.
- Interactive classes with `:focus-visible` set `-webkit-tap-highlight-color: transparent` locally.
- Visuals track **shadcn Nova**: oklch tokens, focus border + `0 0 0 3px ring/50%`, shadowless controls, ringed cards, tinted destructive states. Extra dark-mode styling goes in `.dark &` at the component's end.
- Comments stay short and factual — explain non-obvious constraints only. No shadcn references, no cross-file pointers.
- **Section badges**: use `/* --- Section title --- */` with exactly three ASCII hyphens on each side and sentence-case titles (`Variants`, `Sizes`, `Icon padding`). Keep badges on one line; put explanations in a separate ordinary comment immediately after them. Usage headers and explanatory comments are not badges.

## React wrappers

Add classes, native markup, and types only. Docs inspect these functions directly, so keep them **hookless** and side-effect-free.

```tsx
export type XProps<T extends ElementType = 'div'> = PolymorphicProps<T, { 'data-variant'?: 'line' }>

export function X<T extends ElementType = 'div'>({ as, className, ...props }: XProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-x', className)} {...props} />
}
```

- **Polymorphic by default**, with a semantic tag; generic default and `as ??` fallback must match. Component names such as `Card`, `Tabs`, and `Breadcrumb` do not justify fixed tags.
- **Fixed native elements**: tag-named wrappers (`Input`, `Select`, `Table`, etc.), native aliases (`Checkbox`/`Radio`/`Switch`/`Slider`, `Accordion`, `Sheet`, `AvatarImage`), invoker buttons, and checkable menu labels use element-specific attribute types. `Toggle` is a fixed label wrapping a checkbox. **`Button` stays polymorphic** for `as="a"`.
- Element-specific attributes alone do not prevent polymorphism; default-tag props already include them.
- Put component-specific `data-*` in `Extra` as literal unions; React already types `aria-*`. Composite components export their parts (`Card`/`CardHeader`/…).
- Consumers import the CSS themselves (`import 'sheerly/index.css'`); `tsconfig.app.json` covers `src`, so the build type-checks wrappers.

## Docs explorer (`docs/`)

- **Registry**: before editing `docs/registry.tsx`, read its authoritative header for controls and `StateProxy`. Named component exports auto-surface in `App.tsx`.
- **State**: use the nuqs queue for edits and cleanup; remove inactive control keys and invalid select values, preserving unrelated query parameters. Key previews by slug to reset native state.
- **Snippets**: serialize mounted DOM; preserve mixed-content whitespace and live form values, reject stale async results, and fall back to native JSX when a wrapper cannot preserve attributes.
- **Derivation**: `vite.config.doc.ts` extracts prop metadata from TypeScript at build time; `docs/lib/wrapper-map.ts` lazily inspects hookless wrappers for classes, tags, forwarding, and generated children. Keep these mappings derived, not hand-maintained.
- **Preferences**: persist theme, dark mode, snippet language, and class filtering in localStorage with cross-tab synchronization.
- **UI**: reuse Sheerly components; preserve `docs/app.css` layer order so utilities override geometry. Keep keyboard focus visible and label dialogs with `aria-labelledby`.

## Gotchas

- **Polymorphic + attribute default:** never destructure a default (`{ role = 'tab', ... }`) — `TS2322`, since `ComponentProps<T>[string]` is opaque for unresolved `T`. Put it **before** the spread (`<Tag role="tab" {...props} />`); callers still win.
- **Don't delegate between two polymorphic components** — `<PaginationLink {...props}>` inside a generic `PaginationPrevious<T>` won't typecheck. Render `<Tag>` directly and repeat the class.
- **Dropdown submenus** need `popovertarget`/`popovertargetaction`, **not** `command`/`commandfor` (invoker commands light-dismiss the parent), and must be DOM-nested inside the parent `-content`.
- **Carousel** sets no `flex-basis`/`gap` on slides: a fixed basis plus gap makes the first/last snap positions unreachable, silently breaking `::scroll-button():disabled` and `::scroll-marker:target-current`.
- **`scale` on an anchored element breaks fixed-position pseudos** — any non-`none` `scale` makes the element the containing block for `position: fixed` descendants, so their anchor positioning resolves against the element instead of the anchor.
- **`position-area: none` is the only keyword that clears an inherited area** — `normal` and `auto` are rejected and the base value wins.
- **A definite `width` defeats `max-width: 100%` in shrink-to-fit parents** — a fixed width inflates the flex wrapper's automatic minimum; use `width: min(20rem, 100%)` so percentage resolution keeps the parent shrinkable.
- **Avatar fallback**: hide or omit an unavailable image; CSS cannot detect failed network requests.

## Adding a component

1. `src/{component}.css` (usage header first), `@import`ed from `src/index.css`.
2. `src/{component}.tsx` per the pattern above; export from `src/index.ts`.
3. Add a component entry to `docs/registry.tsx` and its named export list; add a section in `show-case.html`.
