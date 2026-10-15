# AGENTS.md

Sheerly is a **CSS-only** component library: tokens (`--sheerly-*`) plus component classes (`.sheerly-*`). No Tailwind, no shadcn runtime, **no component JS** — every component is native HTML styled with modern CSS. Optional hookless React wrappers add types.

Target **latest Chrome only**, so use bleeding-edge CSS freely (`@starting-style`, `appearance: base-select`, nesting, `field-sizing`, anchor positioning, `::scroll-marker`, `interestfor`, invoker commands).

## Layout

- `src/root.css` — tokens only (light `:root`, dark `.dark`). Token names mirror shadcn's theme variables with a `--sheerly-` prefix: semantic/sidebar/chart colors, `font-sans/-serif/-mono`, `letter-spacing` + `tracking-*` scale, `spacing`, `radius` + derived scale, `shadow-*` params + scale (defaults reproduce Tailwind's shadow scale exactly).
- Component geometry (paddings, gaps, control heights) is `calc(var(--sheerly-spacing) * N)`; components never hardcode a font stack. Floating layers are borderless: outer `foreground/10%` ring (Tailwind `ring-1`, never `inset`) + `--sheerly-shadow-md` (submenus and sheets use `-lg`), small lifts `--sheerly-shadow-sm`/`-xs`.
- `src/root.{theme}.css` — optional theme overrides. Consumers import them **after** `index.css`; they redefine tokens for `:root`/`.dark` across every aspect: fonts, letter-spacing, spacing, radius, shadow params, charts, colors.
- `src/{component}.css` + `src/{component}.tsx` — colocated pair per component. Barrels: `src/index.css` (CSS), `src/index.ts` (React).
- `src/utils/` — `cn.ts` (class join), `polymorphic.ts` (`PolymorphicProps`), `position-area.ts` (`PositionArea`, the CSS `<position-area>` grammar), `cssvar.ts` (`useCSSVar`, the library's one React hook).
- `src/types.d.ts` — the one ambient file typing cutting-edge HTML for React (`interestfor`, `popover="hint"`, `command`/`commandfor`, `closedby`, `<selectedcontent>`). Shared with `docs/`.
- `index.html`, `show-case.html` (static, no React), `style.html` (live token reference); `vite.config` globs `**/*.html`.

## CSS conventions

- Each `src/{component}.css` opens with a usage header — the source of truth for that component's markup contract (required children, attributes, parts). Keep it current.
- `.sheerly-{component}`, parts `.sheerly-{component}-{part}`. Variants/sizes via `data-variant`/`data-size`; the default needs **no** attribute.
- State from **native selectors first** (`:checked`, `:open`, `[hidden]`, `:disabled`); `[data-state]`/`aria-*` accepted as aliases where shadcn uses them.
- Icons are **embedded in CSS** as a masked `::before`/`::after` — never an `<svg>` child. Conditional glyphs key off `:empty`, so children override them.
- Floating layers use the **popover API + anchor positioning**, never JS: `popover="hint"` + `interestfor` for hover, `popover` + invoker commands for click. The wrapper declares `anchor-name` + `anchor-scope` as **`--sheerly-anchor-{component}`**; a unique inline `anchor-name` needs no wrapper (flat tooltip demo in the registry).
- Placement via `--sheerly-position-area`, which the four wrappers that read it expose as a prop typed `PositionArea`; the trigger↔content gap is the shared `--sheerly-side-offset` var.
- State aliases accepted alongside native selectors: `aria-invalid` = destructive border + ring, `aria-expanded` = pressed look on buttons, `aria-disabled` = disabled. `data-icon="inline-start" | "inline-end"` on an `<svg>` child tightens the padding on that side.
- The tooltip arrow is **opt-in**: `data-arrow` on the content shows a rotated square placed midway between the trigger and content boxes (two `anchor()` reads), so it follows position-try flips; it needs the wrapper's anchor name.
- Visuals track **shadcn Nova**: oklch semantic tokens, focus = ring border + `0 0 0 3px ring/50%`, no shadows on controls (cards ring instead), destructive is tinted not solid. Token set in `src/root.css`. Where dark mode needs more than the token swap (active fills, switch thumbs, tinted variants), the override lives in a `.dark &` block at the end of the component's CSS.
- Comments stay short and factual — explain non-obvious constraints only. No shadcn references, no cross-file pointers.

## React wrappers

Thin and **hookless** — no state, refs or effects. A wrapper adds a class and types, nothing else. The one exception is a floating-layer content (`TooltipContent`, `PopoverContent`, `HoverCardContent`, `DropdownMenuContent`): it takes `--sheerly-position-area` typed `PositionArea` and passes it to `useCSSVar`, which writes the inline var and returns the ref the wrapper attaches.

```tsx
export type XProps<T extends ElementType = 'div'> = PolymorphicProps<T, { 'data-variant'?: 'line' }>

export function X<T extends ElementType = 'div'>({ as, className, ...props }: XProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-x', className)} {...props} />
}
```

- **Polymorphic by default**, defaulting to the **semantic** tag for the role (`nav`, `ol`, `li`, `a`, `h3`, `p`, …) — not `div` for everything. The generic default and the `as ??` fallback must name the same tag.
- **Exception — if the component's name names a tag, it *is* that element**: keep it non-polymorphic with `*HTMLAttributes<…>`, since `as` would contradict the name. Covers `Input`, `Textarea`, `Select`, `Label`, `Table`, `Kbd`, `Progress`, `Slider`, `Dialog`, the aliases (`Checkbox`/`Radio`/`Switch`/`Toggle` → `<input>`, `Accordion` → `<details>`, `Sheet` → `<dialog>`, `AvatarImage` → `<img>`), invoker buttons needing a real `<button>` (`DialogClose`, `SheetClose`, `DropdownMenuItem`, `DropdownMenuSubTrigger`), and checkable menu rows needing a real `<label>` to wrap a hidden input (`DropdownMenuCheckboxItem`, `DropdownMenuRadioItem`). **`Button` is the deliberate exception** — `as="a"` is too useful. Anything component-named (`Card`, `Tabs`, `Breadcrumb…`) that *isn't* polymorphic is a bug.
- Element-specific attributes are **not** a reason to skip `as`: `ComponentPropsWithoutRef<'table'>` equals `TableHTMLAttributes`, so `cellPadding`/`htmlFor` still typecheck at the default `T`. Decide by the name test.
- Put component-specific `data-*` in `Extra` as literal unions; React already types `aria-*`. Composite components export their parts (`Card`/`CardHeader`/…).
- Consumers import the CSS themselves (`import 'sheerly/index.css'`); `tsconfig.app.json` covers `src`, so the build type-checks wrappers.

## Docs explorer (`docs/`)

Component nav · live preview · controls + props table. `docs/registry.tsx` is the single source of truth: one **named `export const`** per component with `controls`, `props`, and `render(state)`; `App.tsx` does `import * as registry`, so a new export auto-surfaces. Snippets are serialized from the mounted DOM (`docs/lib/serialize.ts`), so preview and snippet can't drift. The snippet panel has an **HTML / React** toggle: `serialize()` emits HTML, `serializeReact()` reverse-maps each element's `sheerly-*` class back to the wrapper component via `docs/lib/reactModel.tsx` (which renders the real `src/` wrappers once at module scope to build the class→component+defaultTag map — never a hand-maintained table). Composite parts (e.g. `CardHeader`) come out as components because each part is its own element; shared classes are disambiguated by the rendered tag (`DropdownMenuItem`=`<button>` vs `DropdownMenuLinkItem`=`<a>`). The `reactModel` build must stay at **module scope** — calling `createRoot`/`flushSync` from inside a React lifecycle is a no-op and yields an empty map. State is a URL-synced **presence map of strings** read through a two-way `StateProxy` whose coercion follows the control `type` — so a string-valued on/off attribute (`aria-invalid`) is a `select` control, not a `boolean`. **The header comment in `docs/registry.tsx` is authoritative; read it before touching the registry.**

## Gotchas

Each cost a debugging session.

- **Polymorphic + attribute default:** never destructure a default (`{ role = 'tab', ... }`) — `TS2322`, since `ComponentProps<T>[string]` is opaque for unresolved `T`. Put it **before** the spread (`<Tag role="tab" {...props} />`); callers still win.
- **Don't delegate between two polymorphic components** — `<PaginationLink {...props}>` inside a generic `PaginationPrevious<T>` won't typecheck. Render `<Tag>` directly and repeat the class.
- **Dropdown submenus** need `popovertarget`/`popovertargetaction`, **not** `command`/`commandfor` (invoker commands light-dismiss the parent), and must be DOM-nested inside the parent `-content`.
- **Carousel** sets no `flex-basis`/`gap` on slides: a fixed basis plus gap makes the first/last snap positions unreachable, silently breaking `::scroll-button():disabled` and `::scroll-marker:target-current`.
- **`scale` on an anchored element breaks fixed-position pseudos** — any non-`none` `scale` makes the element the containing block for `position: fixed` descendants, so their anchor positioning resolves against the element instead of the anchor. The tooltip entrance is opacity-only for this reason; zoom entrances on popover/hover-card/dropdown are fine (no anchored pseudos there).
- **`position-area: none` is the only keyword that clears an inherited area** — `normal` and `auto` are rejected and the base value wins.
- **`position-try-fallbacks` resolve per element** — a small anchored pseudo (the tooltip arrow) still fits where the content has already flipped, so it ends up on the opposite side of the trigger. Place such decorations geometrically between the two boxes (midpoint of two `anchor()` reads), never with their own `position-area`.
- **A definite `width` defeats `max-width: 100%` in shrink-to-fit parents** — a fixed width inflates the flex wrapper's automatic minimum; use `width: min(20rem, 100%)` so percentage resolution keeps the parent shrinkable.

## Adding a component

1. `src/{component}.css` (usage header first), `@import`ed from `src/index.css`.
2. `src/{component}.tsx` per the pattern above; export from `src/index.ts`.
3. `export const` in `docs/registry.tsx`; section in `show-case.html`.
