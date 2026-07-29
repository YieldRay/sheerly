# AGENTS.md

## What this is

Sheerly is a CSS-only component library. No Tailwind. No shadcn runtime. Pure CSS custom properties (`--sheerly-*` tokens) with component classes (`.sheerly-*`).

An **optional** React entry point (`src/index.ts`) ships thin, **hookless** typed JSX wrappers (`<Button>`, `<Dialog>`, etc.) colocated with their stylesheets in `src/` for consumers who want types — it's not required and the core stays CSS-only. See "React wrappers" below.

## Commands

```bash
bun run dev        # Vite dev server (docs/ explorer)
bun run build      # tsc -b && vite build
bun run build:lib  # tsc -b && vite build --config vite.lib.config.ts (library bundle)
bun run lint       # oxlint
bun run preview    # Preview the production build
```

## Architecture

- `src/root.css` — Design tokens (colors, radii, spacing, shadows). Light in `:root`, dark in `.dark`.
- `src/{component}.css` — One file per component.
- `src/index.css` — Barrel that `@import`s root + all components.
- `index.html` — Home page.
- `show-case.html` — Static showcase of all components (no React rendering).
- `style.html` — Design-token reference for library users: renders every `--sheerly-*` custom property (semantic + sidebar colors as swatches, radii, focus ring, pill radius). Values are resolved live via `getComputedStyle`, and a `.sheerly-switch` toggles `.dark` to preview both palettes. Auto-bundled by `vite.config` (globs `**/*.html`).
- `docs/` — Vite+React docs explorer (Dimsum-style). Three panes: component nav, live preview canvas, and a right panel with realtime prop controls + a props table. `docs/registry.tsx` is the single source of truth: each component is a **named `export const`** (`Component`) declaring `controls`, a `props` reference table, and a `render(state)` that returns **JSX**. `docs/App.tsx` does `import * as registry` and collects every exported `Component`, so adding a new `export const` auto-surfaces it in the nav (alphabetical). The live preview renders the JSX directly; the code snippet is derived from the mounted DOM node's `outerHTML` (pretty-printed by `docs/lib/serialize.ts`) so preview and snippet always match. The `CodePanel` header has a **"sheerly-* only" `Toggle`** (local, non-URL state in `App.tsx`) that, when on, passes `sheerlyOnly` to `serialize()` to strip every non-`sheerly-*` token from each `class` attribute in the snippet (dropping the `class` attribute entirely if nothing remains); it affects only the displayed/copied snippet, never the live preview DOM. All control/prop values are **strings** at rest (HTML has no other type; the props table `type` column is a doc hint only). The underlying URL-backed state is a presence map (`Record<string,string>`): a key present (incl. `""`) means the attribute is set (`""` renders as a bare attribute); a key absent means it's omitted. In the URL, absent is `null` (nuqs's "not in the query string"), with no sentinel. **`render(state)` receives a `StateProxy`, not the raw map — the binding is two-way.** The proxy is indexed by control key and the **control `type` governs coercion**: a `boolean` control (only for genuine HTML boolean attributes like `checked`/`disabled`/`open`) reads as a real `boolean` (`disabled={state.disabled}`) and assigning a boolean toggles presence (`true`→`""`, `false`/`null`→absent); a `select`/`text` control reads as its string value or `undefined` when absent (so the attribute omits) — assign a string to set it, `null` (or `""` for a `select`) to delete. So string-valued attributes that are conceptually on/off (`aria-invalid`, `data-disabled`) are **`select`** controls (`"" | "true"[ | "false"]`), *not* boolean toggles. Because reads/writes go through the proxy, interacting with the live preview (typing, dragging a slider, checking a box, switching tabs, opening a `<details>`) writes straight back into state → URL → controls → snippet; each interactive `render` is controlled (`value`/`checked` + `onChange`, or `onToggle`/`onClick` assigning `state.x = …`) with no `readOnly`. Command-driven components (dialog, sheet, popover, tooltip) stay native/uncontrolled. A prop whose name starts with `--` is a CSS custom property applied via inline `style` (e.g. `--sheerly-tooltip-position`), otherwise it's a plain HTML attribute. State (active component `?@=` + each control) is synced to the URL via **nuqs** (`SingleParserBuilder`/`parseAsString`, `NuqsAdapter` from `nuqs/adapters/react` wraps `<App>` in `docs/main.tsx`); parsers use no `withDefault` so a control's declared default is applied at read time and only non-default values appear in the query string, keeping URLs clean and shareable. The docs select control reuses `.sheerly-select` (borderless trigger + native picker with checkmark). `src/types.d.ts` augments React JSX types for cutting-edge HTML (`<selectedcontent>`, `interestfor`, `popover="hint"`). `docs/app.css` is the styling. `docs/components/` holds the explorer's chrome components (`Sidebar`, `Topbar`, `Drawer`, `CodePanel`, etc.) plus `icons.tsx` — every SVG icon (docs chrome icons like `Logo`/`MenuIcon`/`CloseIcon`/`Chevron*`/`CopyIcon`, plus preview icons like `PlusIcon`/`ItalicIcon` used by `registry.tsx`) is a `(props: React.SVGProps<SVGSVGElement>) => JSX` component that spreads `props` onto its `<svg>`.

## Components

| File | Class | Native element | Notes |
|------|-------|---------------|-------|
| `button.css` | `.sheerly-button` | `<button>` | Variants: default/primary, secondary, tertiary/ghost, muted, destructive, outline, link. Sizes: xs/sm/md/lg/icon-*. `data-rounded="full"` for pill. `[data-icon]` on children for spacing. |
| `input.css` | `.sheerly-input` | `<input>` | Sizes: xs/sm/md/lg. `aria-invalid` for error ring. |
| `textarea.css` | `.sheerly-textarea` | `<textarea>` | Uses `field-sizing: content`. |
| `label.css` | `.sheerly-label` | `<label>` | `data-disabled="true"` for muted state. |
| `checkbox.css` | `.sheerly-checkbox` | `<input type="checkbox">` | Supports native `:checked` and Radix `[data-state="checked"]`. |
| `radio.css` | `.sheerly-radio` | `<input type="radio">` | `.sheerly-radio-group` wrapper. |
| `switch.css` | `.sheerly-switch` | `<input type="checkbox" role="switch">` | Sizes: default, sm. |
| `select.css` | `.sheerly-select` | `<select>` | Uses `appearance: base-select`. Requires `<button><selectedcontent></selectedcontent></button>` as first child. `::picker(select)`, `::picker-icon`, `::checkmark`. Animated picker. |
| `dialog.css` | `.sheerly-dialog` | `<dialog>` | Open via invoker command (`commandfor`/`command="show-modal"`/`close`); `.showModal()` / `.close()` also work. `closedby="any"` for light-dismiss. Sub-classes: `-header`, `-title`, `-description`, `-body` (scrollable), `-footer` (sticky), `-close` (renders an embedded close (X) icon via masked `::before` when `:empty` — no `<svg>` child needed). `@starting-style` animations. |
| `sheet.css` | `.sheerly-sheet` | `<dialog>` | Slides in from an edge. Open via invoker command (`commandfor`/`command="show-modal"`/`close`); `.showModal()` / `.close()` also work. `closedby="any"` for light-dismiss. `data-side="right"` (default) / `left` / `top` / `bottom`. Sub-classes: `-header`, `-title`, `-description`, `-body` (scrollable), `-footer`, `-close` (renders an embedded close (X) icon via masked `::before` when `:empty` — no `<svg>` child needed). `translate` + `@starting-style` slide animations. |
| `dropdown-menu.css` | `.sheerly-dropdown-menu` | `<span>` wrapper | Click-triggered menu via the native popover API. The top-level trigger uses invoker commands (`commandfor`/`command="toggle-popover"`); `popover` (auto) + anchor positioning; light-dismiss & Esc are native. **No JS, no nested `<input>`.** Items are plain `<button>`/`<a>` rows (selecting closes the menu). Sub-classes: `-content` (the `popover` panel; a `-content` nested directly inside a `-sub` is auto-styled as a submenu panel via the child combinator — no `data-sub`), `-item` (`data-variant="destructive"`, `disabled`/`aria-disabled`, `data-inset`), `-label`, `-shortcut` (trailing key hint), `-group`, `-separator`, `-sub` (`display: contents`), `-sub-trigger` (embedded chevron via masked `::after`). Submenus are **nested popovers** (DOM-nested inside `-content` so Chrome keeps the ancestor chain open), anchored inline-end; the `-sub-trigger` **must use `popovertarget`/`popovertargetaction`, NOT `command`/`commandfor`** — the invoker-command API light-dismisses the parent when the submenu opens, whereas `popovertarget` preserves the nested chain. Position via `--sheerly-dropdown-menu-position`. 1:1 with shadcn base-nova. |
| `accordion.css` | `.sheerly-accordion` | `<details>` | Uses `name` attribute for exclusive open. `.sheerly-accordion-content` for body. |
| `slider.css` | `.sheerly-slider` | `<input type="range">` | Chrome-only `::-webkit-slider-*` pseudo-elements. |
| `progress.css` | `.sheerly-progress` | `<progress>` | Variants: default, blue, green/success, red/error, amber/warning. Sizes: sm/lg. |
| `kbd.css` | `.sheerly-kbd` | `<kbd>` | `.sheerly-kbd-group` for key combos. |
| `card.css` | `.sheerly-card` | `<div>` | Uses `--sheerly-card-spacing` var. Sub: `-header`, `-title`, `-description`, `-action`, `-content`, `-footer`. `data-size="sm"`. `data-direction="column"` on footer. |
| `table.css` | `.sheerly-table` | `<table>` | `.sheerly-table-container` for overflow scroll. Semantic HTML, no classes on inner elements. `data-state="selected"` on `<tr>`. |
| `badge.css` | `.sheerly-badge` | `<span>` | Pill-shaped. Variants: default, secondary, destructive, outline, ghost, success, warning, error, blue. |
| `alert.css` | `.sheerly-alert` | `<div role="alert">` | Callout. Leading icon is **embedded in CSS** (masked `::before`), swaps per variant — no `<svg>` child needed. `data-variant`: default/info/success/warning/destructive. CSS grid (`auto 1fr`). Sub-classes: `-title`, `-description`, `-action` (absolute top-right). |
| `separator.css` | `.sheerly-separator` | `<div>` | `data-orientation="vertical"` for vertical line. |
| `scrollbar.css` | `.sheerly-scrollbar` | `<div>` | Thin, theme-tinted scrollbar for any overflow container (same style as the select picker). Standard `scrollbar-width`/`scrollbar-color` + styled `::-webkit-scrollbar-*` (pill thumb at `--sheerly-foreground`/20%, 35% on hover). `data-orientation="vertical"`/`"horizontal"` applies the matching overflow so the class alone suffices; otherwise set your own `overflow` + size inline. |
| `skeleton.css` | `.sheerly-skeleton` | `<div>` | Pulse animation. Set width/height/border-radius inline. |
| `spinner.css` | `.sheerly-spinner` | `<span>` | Spin animation. Glyph is **embedded in CSS** (masked mask on the element itself) — no `<svg>` child needed (a bare `<span>` works). Sizes: sm/default/md/lg. |
| `avatar.css` | `.sheerly-avatar` | `<div>` | Sizes: sm/default/lg/xl. `.sheerly-avatar-fallback` for initials. `.sheerly-avatar-group` for stacked avatars. |
| `tooltip.css` | `.sheerly-tooltip` | `<span>` wrapper | Uses `popover="hint"` + `interestfor` + anchor positioning. `.sheerly-tooltip-content` is the floating label. Position via `--sheerly-tooltip-position` custom property. |
| `popover.css` | `.sheerly-popover` | `<span>` wrapper | Click-triggered floating panel. Trigger/close buttons use invoker commands (`commandfor`/`command="toggle-popover"`/`hide-popover`). `.sheerly-popover-content` is the neutral (card-like) surface — unlike tooltip, no dark label style. `popover` (auto) + anchor positioning. Position via `--sheerly-popover-position`. |
| `carousel.css` | `.sheerly-carousel` | `<ul>`/`<div>` scroll container | **Pure CSS, no JS** — per the [MDN CSS Carousels guide](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Overflow/Carousels). The element itself is the scroll-snap flex container; direct children (`.sheerly-carousel-item` or `<li>`) are slides. **`.sheerly-carousel-item` defaults to `width: 100%`** (one per page); override with your own `width` (`50%` = two, …) — bare children get no default. Plus height/aspect-ratio set by the author. The component deliberately sets **no** flex-basis or gap on `& > *` (a fixed basis + gap makes the first/last snap positions unreachable, breaking `:disabled` buttons and `:target-current` dots); it only sets `flex-shrink: 0` + `scroll-snap-align: center`. Prev/next buttons are browser-generated via `::scroll-button(left/right)` (Radix chevron `content` data-URI + alt text, `position: fixed` + `anchor()`, revealed on `:not(:hover)`, auto-`:disabled` at the ends); dot navigation via `::scroll-marker-group` (`scroll-marker-group: after`, `position-area: bottom center`, pill with `backdrop-filter`) + per-item `::scroll-marker` (`:target-current` = active). `data-name` on a slide supplies its marker's accessible name. |
| `hover-card.css` | `.sheerly-hover-card` | `<span>` wrapper | Hover/focus-triggered preview of content behind a link. Like tooltip it opens on hover with **no JS** (`popover="hint"` + `interestfor`), but like popover `.sheerly-hover-card-content` is a neutral card surface (not a dark label) you fill with rich content. Anchor positioning; position via `--sheerly-hover-card-position`. Trigger `interest-delay` (open/close hover delay) via `--sheerly-hover-card-delay` (default `0.2s`; e.g. `0.1s 0.3s` for distinct open/close). |
| `tabs.css` | `.sheerly-tabs` | `<div>` | `.sheerly-tabs-list` (default or `data-variant="line"`), `.sheerly-tabs-trigger` (`aria-selected`/`data-state`), `.sheerly-tabs-content` (`[hidden]`). |
| `toggle.css` | `.sheerly-toggle` | `<label>` + `<input type="checkbox">` | Two-state button. State lives in a nested (visually hidden) checkbox — the label reflects `:checked` via `:has(:checked)`, so it toggles with **no JS**. `aria-pressed="true"` / `data-state="on"` on a plain `<button>` also supported. Variants: default, outline. Sizes: sm/default/lg. |
| `pagination.css` | `.sheerly-pagination` | `<nav>` | Page navigation. `.sheerly-pagination-content` (`<ul>`), `-item` (`<li>`), `-link` (`<a>`, ghost-button style; `aria-current="page"` = active/outline; `aria-disabled="true"` = disabled), `-ellipsis` (`<span>`). Prev/Next chevrons are **embedded in CSS** (masked `::before`/`::after`) via `data-role="previous"`/`"next"` — no `<svg>` child needed. |
| `breadcrumb.css` | `.sheerly-breadcrumb` | `<nav>` | Path hierarchy of links. `.sheerly-breadcrumb-list` (`<ol>`), `-item` (`<li>`), `-link` (`<a>`, muted→foreground on hover), `-page` (`<span role="link" aria-current="page" aria-disabled="true">`, current page), `-separator` (`<li>`), `-ellipsis` (`<span>`, collapsed indicator). Separator chevron and ellipsis (`…`) glyphs are **embedded in CSS** (masked `::after`/`::before`) when the element is `:empty` — pass children (e.g. a dot/slash) to override the separator; no `<svg>` child needed. |
| `typography.css` | `.sheerly-typography` | `<div>` wrapper | Prose container. **Unlike shadcn** (per-element utility classes), it styles **every descendant** element via nested selectors (`& h1`…`h4`, `& p`, `& a`, `& blockquote`, `& ul`/`ol`/`li`, `& code`/`pre`, `& table`/`th`/`td`, `& small`) following the Nova scale — just render semantic HTML inside. Vertical rhythm via `margin-block-start` (first child reset). `data-variant="lead"`/`"large"`/`"muted"` on a child element for text emphasis. |

## React wrappers

Optional, opt-in typed JSX wrappers are **colocated in `src/`** next to their stylesheet (`src/button.tsx` sits beside `src/button.css`). They are **hookless** — each is just `({ className, ...props }) => <el className={cn('sheerly-x', className)} {...props} />`. The core library stays CSS-only; consumers still import the stylesheet separately (`import 'sheerly/index.css'`).

- **One `.tsx` per component** colocated with its `src/{component}.css`; `src/index.ts` is the barrel (`export *`) — the React entry point (distinct from `src/index.css`, the CSS barrel).
- **`src/cn.ts`** — a dependency-free `cn(...)` join helper so a consumer's `className` **extends** (not replaces) the base class.
- **`src/types.d.ts`** — the single shared ambient declaration file (used by both `src/` wrappers and the `docs/` explorer): augments React types for cutting-edge HTML (`interestfor`, `popover="hint"`, `command`/`commandfor` on buttons, `closedby` on dialog, `<selectedcontent>`), plus the `vite/client` reference.
- **Strong typing:** each wrapper extends the correct `*HTMLAttributes<T>` and declares literal unions for `data-*` (e.g. `Button`'s `'data-variant'`, `'data-size'`). `aria-*` are already typed by React. Composite components export sub-parts (`Card`/`CardHeader`/…, `Dialog`/`DialogClose`/…, `Tabs`/`TabsTrigger`/…). `Select` injects the required `<button><selectedcontent/></button>` trigger before its children.
- `tsconfig.app.json` includes `src` so `bun run build` (`tsc -b`) type-checks the wrappers.

## Design system

Tokens follow **shadcn Nova** (`base-nova` style) with oklch colors:
- Colors: semantic tokens only (`--sheerly-color-primary`, `-foreground`, `-border`, `-input`, `-ring`, `-muted`, `-accent`, `-destructive`, `-card`, `-popover`)
- Radii: `--sheerly-radius: 0.625rem` base with derived scale (sm/md/lg/xl/2xl). Buttons/inputs use `rounded-lg`, cards/dialogs use `rounded-xl`.
- Sizes: `xs=24px`, `sm=28px`, default=`32px`, `lg=36px`
- Focus: `border-color: ring` + `box-shadow: 0 0 0 3px ring/50%` (no two-layer)
- No shadows on buttons/inputs. Cards/dialogs use `ring-1 ring-foreground/10` (inset box-shadow).
- Destructive variant: tinted background (`destructive/10`), not solid red fill.
- Font: Geist Sans / Geist Mono

## Conventions

- **No Tailwind.** All styling is vanilla CSS with nested selectors.
- **Component class:** `.sheerly-{component}` (e.g. `.sheerly-button`, `.sheerly-dialog`).
- **Variants via data attributes:** `data-variant="..."`, `data-size="..."`.
- **Defaults:** Components render their default variant/size without any `data-*` attribute (button defaults to primary/sm).
- **Dark mode:** `.dark` class on an ancestor element.
- **Browser target:** Latest Chrome only. Use modern CSS freely (`@starting-style`, `appearance: base-select`, CSS nesting, `field-sizing`, relative color syntax, anchor positioning).
- **Select uses customizable select API:** `appearance: base-select`, `<button><selectedcontent></selectedcontent></button>` pattern, `::picker(select)`, `::picker-icon`, `::checkmark`.
- **Dialog uses native `<dialog>`:** `.showModal()`, `::backdrop`, `@starting-style` for enter/exit animations.
- **Accordion uses native `<details>`:** `name` attribute for exclusive open behavior.

## Adding a new component

1. Create `src/{component}.css` with `.sheerly-{component}` class.
2. Add `@import "./{component}.css";` to `src/index.css`.
3. Add a demo section to `index.html`.
4. Update the Components table in this file.
