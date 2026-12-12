# AGENTS.md

Sheerly is **CSS-only**: `--sheerly-*` tokens and `.sheerly-*` classes style native HTML. No Tailwind, shadcn runtime, or component JS in `src/`. React wrappers are optional and hookless; `docs/` may use hooks and Tailwind.

**Target: latest Chrome only.** Use modern HTML/CSS freely (`@starting-style`, `appearance: base-select`, nesting, `field-sizing`, anchor positioning, `::scroll-marker`, `interestfor`, `focusgroup`, invoker commands) without JS polyfills or `@supports` fallbacks, while keeping platform safeguards (`color-scheme`, `text-scale`, `prefers-reduced-motion`, `forced-colors`, modal `overscroll-behavior`).

## Layout

- `src/root.css`: tokens only; `:root` (`color-scheme: light dark`, honoring `meta[name="color-scheme"]`), `.dark` (`color-scheme: dark`). Names mirror shadcn (`--sheerly-*`); shadows match Tailwind's scale.
- `src/root.{theme}.css`: token and component overrides imported **after** `index.css`.
- `src/{component}.css` + `.tsx`: colocated styles and wrapper exported via `src/index.css` and `src/index.ts`.
- `src/types.d.ts`: shared React augmentations for modern HTML, reachable from the published type entry and free of Vite deps.
- `show-case.html` / `style.html`: static component demos and live token reference.

## CSS conventions

- **API & naming**: start each `src/{component}.css` with its usage header (markup contract). Classes: `.sheerly-{component}`, `.sheerly-{component}-{part}`. Variants/sizes use `data-variant`/`data-size` (none for default).
- **Sizing & typography**: geometry uses `calc(var(--sheerly-spacing) * N)`; typography uses tokens, `rem`/`em`, and unitless `line-height` (leave `:root`/`html` `font-size` unset). Use `min-height` + `padding-block: 0` on `inline-flex` controls (`button`, `toggle`, `select`, `tabs`, `pagination-link`); keep `height` + `min-height` on square icon buttons. Cap `field-sizing: content` textareas with `max-block-size` (e.g., `16lh`).
- **Scoped resets**: only tokens are global. Scope `box-sizing: border-box` to components and styled sub-elements (`base-select` `option`/`optgroup`/`legend`, `fieldset`, `label`, `.sheerly-scrollbar`); clear `margin: 0` on native inputs (`checkbox`, `radio`, `switch`). Normalize native defaults for substitute tags via explicit class groups and property resets before component styles, preserving native-control styling and focus visibility. Avoid `*`/prefix resets, `all: unset`, and consumer-reset dependencies in library CSS and HTML pages. Reset only visual-affecting defaults, reuse declarations, compare minified/gzip sizes, and verify computed styles in Chrome across substitute tags (with unclassed elements/controls unchanged) using library CSS alone.
- **State & focus**: prefer native selectors (`:checked`, `:open`, `[hidden]`, `:disabled`) with `data-state`/`aria-*` aliases; use `disabled` or `inert` to block activation. Use `focusgroup` (`"menu nomemory"`, `"tablist nomemory"`) for roving focus. Interactive `:focus-visible` selectors set `-webkit-tap-highlight-color: transparent` locally.
- **Glyphs & icons**: built-in glyphs use masked `::before`/`::after` keyed off `:empty` so SVG children override them. Keep text/state in the DOM, mark decorative SVGs `aria-hidden="true"`, and set `data-icon="inline-start" | "inline-end"` on SVGs to tighten side padding.
- **Floating & modal layers**: popovers use `popover="hint"` + `interestfor` (hover) or invoker commands (click); keep tooltips hoverable (no `pointer-events: none`). Wrappers scope `--sheerly-anchor-{component}` (unique inline anchors need no wrapper); inline `--sheerly-position-area` (`as CSSProperties`) and `--sheerly-side-offset` set placement and gap. Surfaces are borderless (`foreground/10%` ring + shadow `-md`, `-lg` submenus/sheets, `-sm`/`-xs` small lifts). Modal `<dialog>` sets `overscroll-behavior: contain`; `::backdrop` sets `overflow: hidden; overscroll-behavior: contain`.
- **Visuals, color & motion**: track **shadcn Nova** (`oklch` tokens, focus border + `0 0 0 3px ring/50%`, shadowless controls, ringed cards, tinted destructive states, `.dark &` at file end). Use `color-mix(in oklab, ...)` with neutrals (`in oklch` tints low-chroma neutrals pink). Support `@media (forced-colors: active)` on custom controls, active tabs, and focus rings via system keywords (`Highlight`, `HighlightText`, `CanvasText`, `ButtonText`, `GrayText`). Gate spatial, entry/exit, and `scroll-behavior: smooth` motion under `@media (prefers-reduced-motion: no-preference)` (or slow persistent animations under `reduce`), keeping static end states visible and writing `allow-discrete` inside the `transition` shorthand (`display 0.2s allow-discrete`) — never as a separate `transition-behavior` declaration, because Lightning CSS does not yet recognize that property and hoists unrecognized declarations above the shorthand it resets, so exit animations survive only in dev.
- **Comments & badges**: comments stay short, factual, and limited to non-obvious constraints (no shadcn or cross-file pointers). Section badges: single-line `/* --- Section title --- */` (3 ASCII hyphens each side, sentence-case) with explanations on the following line.

## React wrappers

Hookless, side-effect-free classes, markup, and types only (docs inspect these functions directly):

```tsx
export type XProps<T extends ElementType = 'div'> = PolymorphicProps<T, { 'data-variant'?: 'line' }>

export function X<T extends ElementType = 'div'>({ as, className, ...props }: XProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-x', className)} {...props} />
}
```

- Polymorphic by default with a semantic tag; generic default and `as ??` fallback must match. Component names (`Card`, `Tabs`, `Breadcrumb`) and element-specific attributes (already in default-tag props) do not require fixed tags.
- Fixed elements: tag-named wrappers (`Input`, `Select`, `Table`, …), native aliases (`Checkbox`/`Radio`/`Switch`/`Slider`, `Accordion`, `Sheet`, `AvatarImage`), invoker buttons, and checkable menu labels use element-specific props; `Toggle` is `<label>` wrapping a checkbox; **`Button` stays polymorphic** (`as="a"`).
- Put `data-*` literal unions in `Extra`; export composite parts together (`Card`/`CardHeader`/…). Consumers import CSS themselves; `tsconfig.app.json` type-checks `src`.

## Docs explorer (`docs/`) & HTML pages

- **Registry & state**: read `docs/registry.tsx`'s header before editing; named exports auto-surface in `App.tsx`. Edit/clean URL state via the nuqs queue (remove inactive keys and invalid select values, keep unrelated params) and key previews by slug.
- **Snippets & derivation**: serialize mounted DOM (preserve whitespace and live values, reject stale async results, fall back to native JSX if a wrapper drops attributes). Keep prop metadata (`vite.config.doc.ts`) and wrapper inspection (`docs/lib/wrapper-map.ts`) derived.
- **Preferences & dark mode**: declare `<meta name="color-scheme" content="light dark">` and `<meta name="text-scale" content="scale">`. Default to OS `prefers-color-scheme` (handle `change` events), store only explicit overrides in `localStorage` with cross-tab sync, and keep `meta[name="color-scheme"]` + toggle `aria-pressed` synced alongside theme, snippet language, and class-filter prefs.
- **Semantics & accessibility**: reuse Sheerly components and preserve `docs/app.css` layer order. Use `type="button"` on non-submit buttons, `addEventListener` instead of inline handlers, `aria-labelledby` on dialogs/forms, `aria-hidden="true"` on decorative SVGs, `<caption>` + `<th scope>` on tables, `tabindex="0"` + `role="region"` + accessible name on scrollable code/tables, and omit redundant ARIA (`role="navigation"` on `<nav>`).

## Gotchas

- **Polymorphic + attribute default**: put defaults before the spread (`<Tag role="tab" {...props} />`), never destructured (`TS2322`); callers still win.
- **Polymorphic delegation**: `<PaginationLink {...props}>` inside generic `PaginationPrevious<T>` fails typechecking; render `<Tag>` directly and repeat the class.
- **Dropdown submenus**: use `popovertarget`/`popovertargetaction` (`command`/`commandfor` light-dismisses the parent) and nest inside parent `-content`.
- **Carousel slides**: omit `flex-basis` and `gap` so first/last snap points stay reachable (`::scroll-button():disabled`, `::scroll-marker:target-current`).
- **`scale` on anchored elements**: non-`none` `scale` traps `position: fixed` descendants to the element instead of the anchor.
- **`position-area: none`**: only keyword that clears an inherited `position-area`.
- **Shrink-to-fit widths**: definite `width` defeats `max-width: 100%`; use `width: min(20rem, 100%)`.
- **`base-select` `<option>`**: UA sets `min-height: 24px`; `box-sizing: border-box` prevents vertical padding from inflating row height.
- **Avatar fallback**: hide or omit unavailable images; CSS cannot detect failed loads.

## Adding a component

1. `src/{component}.css` (usage header first) → `@import` in `src/index.css`
2. `src/{component}.tsx` → export in `src/index.ts`
3. Entry + named export in `docs/registry.tsx` + section in `show-case.html`
