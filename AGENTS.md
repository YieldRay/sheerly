# AGENTS.md

Sheerly is a **CSS-only** component library: design tokens (`--sheerly-*`) plus component classes (`.sheerly-*`). No Tailwind, no shadcn runtime, **no component JS** — every component is native HTML styled with modern CSS. Optional hookless React wrappers ship alongside for consumers who want types.

Target: **latest Chrome only**. Use bleeding-edge CSS freely (`@starting-style`, `appearance: base-select`, nesting, `field-sizing`, relative colors, anchor positioning, `::scroll-marker`, `interestfor`, invoker commands).

## Commands

`bun run dev` (docs explorer) · `build:doc` (type-check + site) · `build:lib` (library bundle) · `lint` (oxlint). Read `package.json` for the exact commands.

## Layout

- `src/root.css` — tokens. Light in `:root`, dark in `.dark`.
- `src/{component}.css` — one file per component, `@import`ed by `src/index.css` (the CSS barrel).
- `src/{component}.tsx` — the React wrapper, colocated with its stylesheet; `src/index.ts` is the React barrel.
- `src/utils/cn.ts` (class join), `src/utils/polymorphic.ts` (`PolymorphicProps`).
- `src/types.d.ts` — the one ambient file augmenting React JSX for cutting-edge HTML (`interestfor`, `popover="hint"`, `command`/`commandfor`, `closedby`, `<selectedcontent>`). Shared by `src/` and `docs/`.
- `index.html` (home), `show-case.html` (static showcase, no React), `style.html` (live token reference). `vite.config` globs `**/*.html`.
- `docs/` — the React docs explorer. See below.

## CSS conventions

- Class per component: `.sheerly-{component}`; parts are `.sheerly-{component}-{part}`.
- Variants/sizes via **data attributes** (`data-variant`, `data-size`); the default variant needs **no** attribute.
- State from **native selectors first** (`:checked`, `:open`, `[hidden]`, `:disabled`), with Radix-style `[data-state]` / `aria-*` accepted as an alias where shadcn uses it.
- Icons are **embedded in CSS** as a masked `::before`/`::after` — no `<svg>` child. Used by `alert` (per variant), `spinner`, `dialog`/`sheet` `-close`, `dropdown-menu` `-sub-trigger`, `pagination` prev/next, `breadcrumb` separator/ellipsis, `carousel` scroll buttons. Where the glyph is conditional it keys off `:empty`, so passing children overrides it.
- Floating layers use the **popover API + anchor positioning**, never JS: `popover="hint"` + `interestfor` for hover (tooltip, hover-card), `popover` + invoker commands for click (dropdown-menu, popover). Placement via `--sheerly-{component}-position`.
- Visual design tracks **shadcn Nova** (`base-nova`): oklch semantic tokens only, focus = ring border + `0 0 0 3px ring/50%`, no shadows on controls, cards ring instead, destructive is a tinted background not a solid fill. Read `src/root.css` for the token set; dark mode is a `.dark` ancestor.

## Components

| File | Native element | Notes |
|---|---|---|
| `button` | `<button>` | Variants + sizes incl. `icon-*`; `data-rounded="full"` for pill. |
| `input`, `textarea`, `label` | `<input>`, `<textarea>`, `<label>` | `aria-invalid` = error ring. Textarea uses `field-sizing: content`. |
| `checkbox`, `radio`, `switch`, `slider` | `<input>` | `switch` is `role="switch"`; `slider` styles `::-webkit-slider-*`. |
| `toggle` | `<label>` + hidden `<input type="checkbox">` | Label reflects state via `:has(:checked)`. `aria-pressed` on a `<button>` also works. |
| `select` | `<select>` | `appearance: base-select`. **Requires `<button><selectedcontent></selectedcontent></button>` as first child.** Styles `::picker(select)`, `::picker-icon`, `::checkmark`. |
| `dialog`, `sheet` | `<dialog>` | Opened by invoker command (`commandfor` + `command="show-modal"`/`close`); `closedby="any"` for light-dismiss. `sheet` adds `data-side`. |
| `dropdown-menu`, `popover`, `tooltip`, `hover-card` | `<span>` wrapper | See the floating-layer convention above. |
| `accordion` | `<details>` | Shared `name` gives exclusive open. |
| `tabs` | `<div>` | `-list` (`data-variant="line"`), `-trigger` (`aria-selected`), `-content` (`[hidden]`). |
| `carousel` | scroll container | Pure CSS scroll-snap; `::scroll-button()` + `::scroll-marker-group`. |
| `table`, `card`, `alert`, `badge`, `kbd`, `progress`, `avatar`, `pagination`, `breadcrumb` | semantic HTML | Presentational; read the CSS for parts and variants. |
| `separator`, `skeleton`, `spinner`, `scrollbar` | `<div>`/`<span>` | Primitives. `scrollbar` styles any overflow container. |
| `typography` | `<div>` wrapper | **Unlike shadcn**, styles every descendant via nested selectors — render plain semantic HTML inside. |

Variants, sizes and sub-classes live in each `src/{component}.css`; read it rather than trusting this table.

## React wrappers

Thin and **hookless** — no state, no refs, no effects. A wrapper only adds a class and types.

```tsx
export type XProps<T extends ElementType = 'div'> = PolymorphicProps<T, { 'data-variant'?: 'line' }>

export function X<T extends ElementType = 'div'>({ as, className, ...props }: XProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-x', className)} {...props} />
}
```

- Every wrapper that renders a real element is **polymorphic** via `PolymorphicProps<T, Extra>`. The generic default and the `as ??` fallback must name the same tag. Use `extends *HTMLAttributes<…>` only when the wrapper injects required children (e.g. `Select`'s trigger).
- Put component-specific `data-*` in `Extra` as literal unions; React already types `aria-*`.
- Composite components export their parts (`Card`/`CardHeader`/…, `Tabs`/`TabsTrigger`/…).
- Consumers import the CSS themselves (`import 'sheerly/index.css'`); `tsconfig.app.json` includes `src`, so the build type-checks the wrappers.

## Docs explorer (`docs/`)

Three panes: component nav, live preview, and controls + props table. `docs/registry.tsx` is the single source of truth — one **named `export const`** per component declaring `controls`, `props`, and `render(state)` returning JSX; `App.tsx` does `import * as registry`, so a new export auto-surfaces in the nav. The snippet is serialized from the mounted DOM node (`docs/lib/serialize.ts`), so preview and snippet can't drift.

State is a **presence map of strings** (`Record<string, string>`) synced to the URL with nuqs: key present (incl. `""`) = attribute set, absent = omitted. `render` receives a two-way `StateProxy` whose coercion is governed by the **control `type`** — `boolean` reads a real boolean and assigns toggle presence; `select`/`text` read strings, and `null` deletes. So a string-valued on/off attribute (`aria-invalid`) is a `select` control, not a `boolean`. Interactions in the preview write back through the proxy, so every interactive render is controlled. The header comment in `docs/registry.tsx` is the authoritative version of all this.

## Gotchas

Each cost a debugging session; don't rediscover them.

- **Polymorphic + attribute default:** never destructure a default (`{ role = 'tab', ... }`) in a polymorphic component — `TS2322`, because `ComponentProps<T>[string]` is opaque for an unresolved `T`. Put the default **before** the spread (`<Tag role="tab" {...props} />`); callers still win.
- **Dropdown submenus** must use `popovertarget`/`popovertargetaction`, **not** `command`/`commandfor` — the invoker-command API light-dismisses the parent popover. Submenu panels must also be DOM-nested inside the parent `-content` to keep the ancestor chain open.
- **Carousel** sets no `flex-basis` or `gap` on slides: a fixed basis plus gap makes the first/last snap positions unreachable, which silently breaks `::scroll-button():disabled` and `::scroll-marker:target-current`.

## Adding a component

1. `src/{component}.css` with `.sheerly-{component}`, then `@import` it from `src/index.css`.
2. `src/{component}.tsx` following the polymorphic pattern; export it from `src/index.ts`.
3. Add an `export const` to `docs/registry.tsx` and a section to `show-case.html`.
4. Add a row to the table above.
