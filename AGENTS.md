# AGENTS.md

Sheerly is a **CSS-only** component library: tokens (`--sheerly-*`) plus component classes (`.sheerly-*`). No Tailwind, no shadcn runtime, **no component JS** — every component is native HTML styled with modern CSS. Optional hookless React wrappers add types.

Target **latest Chrome only**, so use bleeding-edge CSS freely (`@starting-style`, `appearance: base-select`, nesting, `field-sizing`, anchor positioning, `::scroll-marker`, `interestfor`, invoker commands).

## Commands

`bun run dev` · `build:doc` · `build:lib` · `lint`. Exact scripts in `package.json`.

## Layout

- `src/root.css` — tokens (light `:root`, dark `.dark`), including fonts (`--sheerly-font-sans`/`--sheerly-font-mono`; components never hardcode a font stack).
- `src/root.{theme}.css` — optional theme overrides (e.g. `root.terminal.css`). Consumers import them **after** `index.css`; they only redefine tokens for `:root`/`.dark`.
- `src/{component}.css` + `src/{component}.tsx` — colocated pair per component. Barrels: `src/index.css` (CSS), `src/index.ts` (React).
- `src/utils/` — `cn.ts` (class join), `polymorphic.ts` (`PolymorphicProps`), `position-area.ts` (`PositionArea`, the CSS `<position-area>` grammar), `cssvar.ts` (`useCSSVar`, the library's one React hook).
- `src/types.d.ts` — the one ambient file typing cutting-edge HTML for React (`interestfor`, `popover="hint"`, `command`/`commandfor`, `closedby`, `<selectedcontent>`). Shared with `docs/`.
- `index.html`, `show-case.html` (static, no React), `style.html` (live token reference); `vite.config` globs `**/*.html`.

## CSS conventions

- `.sheerly-{component}`, parts `.sheerly-{component}-{part}`. Variants/sizes via `data-variant`/`data-size`; the default needs **no** attribute.
- State from **native selectors first** (`:checked`, `:open`, `[hidden]`, `:disabled`); `[data-state]`/`aria-*` accepted as aliases where shadcn uses them.
- Icons are **embedded in CSS** as a masked `::before`/`::after` — never an `<svg>` child. Conditional glyphs key off `:empty`, so children override them.
- Floating layers use the **popover API + anchor positioning**, never JS: `popover="hint"` + `interestfor` for hover, `popover` + invoker commands for click. Placement via `--sheerly-position-area`, which the four wrappers that read it expose as a prop typed `PositionArea`.
- Visuals track **shadcn Nova**: oklch semantic tokens, focus = ring border + `0 0 0 3px ring/50%`, no shadows on controls (cards ring instead), destructive is tinted not solid. Token set in `src/root.css`.

## Components

Read `src/{component}.css` for variants, sizes and parts. Listed below are the components that **need more than the class on one element** — a required child, a specific attribute, or an external trigger — so styling them correctly isn't guessable:

| Component | Native element | Extra contract |
|---|---|---|
| `select` | `<select>` | `appearance: base-select`; **requires `<button><selectedcontent></selectedcontent></button>` as first child**. Styles `::picker(select)`, `::picker-icon`, `::checkmark`. |
| `dialog`, `sheet` | `<dialog>` | Opened by invoker command (`commandfor` + `command="show-modal"`); `closedby="any"` light-dismisses. `sheet` adds `data-side`. |
| `dropdown-menu`, `popover`, `tooltip`, `hover-card` | `<span>` wrapper | Floating-layer convention above. |
| `accordion` | `<details>` | Shared `name` = exclusive open. |
| `toggle` | `<label>` + hidden checkbox | Reflects state via `:has(:checked)`. |
| `carousel` | scroll container | Pure CSS scroll-snap; `::scroll-button()` + `::scroll-marker-group`. |
| `typography` | `<div>` wrapper | **Unlike shadcn**, styles every descendant — render plain semantic HTML inside. |
| `scrollbar` | any overflow container | You set the size + `overflow` yourself, or use `data-orientation` which sets the matching one. |

Everything else is the class on the matching semantic element, optionally with `-{part}` children: `button`, `button-group`, `input`, `textarea`, `label`, `checkbox`, `radio`, `switch`, `slider`, `tabs`, `table`, `card`, `alert`, `badge`, `kbd`, `progress`, `avatar`, `pagination`, `breadcrumb`, `separator`, `skeleton`, `spinner`.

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
- **Exception — if the component's name names a tag, it *is* that element**: keep it non-polymorphic with `*HTMLAttributes<…>`, since `as` would contradict the name. Covers `Input`, `Textarea`, `Select`, `Label`, `Table`, `Kbd`, `Progress`, `Slider`, `Dialog`, the aliases (`Checkbox`/`Radio`/`Switch`/`Toggle` → `<input>`, `Accordion` → `<details>`, `Sheet` → `<dialog>`, `AvatarImage` → `<img>`), and invoker buttons needing a real `<button>` (`DialogClose`, `SheetClose`, `DropdownMenuItem`, `DropdownMenuSubTrigger`). **`Button` is the deliberate exception** — `as="a"` is too useful. Anything component-named (`Card`, `Tabs`, `Breadcrumb…`) that *isn't* polymorphic is a bug.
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

## Adding a component

1. `src/{component}.css`, `@import`ed from `src/index.css`.
2. `src/{component}.tsx` per the pattern above; export from `src/index.ts`.
3. `export const` in `docs/registry.tsx`; section in `show-case.html`.
4. A row above only if it needs more than the class on one element.
