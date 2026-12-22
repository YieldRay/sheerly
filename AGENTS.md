# AGENTS.md

Sheerly is **CSS-only**: `--sheerly-*` tokens and `.sheerly-*` classes style native HTML. `src/` has no component runtime; React wrappers are optional, hookless classes and types. `docs/` may use hooks and Tailwind.

**Target: latest Chrome only.** Use modern HTML/CSS (`@starting-style`, `appearance: base-select`, nesting, `field-sizing`, anchor positioning, `::scroll-marker`, `interestfor`, `focusgroup`, invoker commands) with no JS polyfills or `@supports` fallbacks. Keep platform safeguards (`color-scheme`, `text-scale`, `prefers-reduced-motion`, `forced-colors`, modal `overscroll-behavior`). The scrollbar fallback below is the only `@supports` exception.

## Layout

- `src/root.css`: tokens only. `:root` uses `color-scheme: light dark` and honors `meta[name="color-scheme"]`; `.dark` forces dark. Names mirror shadcn; shadows follow Tailwind's scale.
- `src/root.{theme}.css`: token and component overrides imported after `index.css` (`sheerly/lib/index.css`, `sheerly/lib/root.{theme}.css`).
- `src/{component}.css` + `.tsx`: styles and wrapper, exported through `src/index.css` and `src/index.ts`.
- `src/{component}.docs.tsx`: docs metadata as `export default { … } satisfies ComponentDocs` (description, controls, HTML props, CSS properties, demo); feeds the docs explorer and manifest.
- `src/utils/`: shared docs types and helpers (`docs-kit.ts`, `docs-icons.tsx`, `position-area.ts`).
- `src/types.d.ts`: React augmentations for modern HTML, reachable from `lib/index.d.ts`, no Vite deps.
- `show-case.html` / `style.html`: static demos and live token reference.
- `docs/index.html`: theme `<link data-theme-name>` registration; `docs/components/OptionsMenu.tsx` builds the theme menu from DOM order.
- `vite.config.doc.ts`: introspects wrapper props for snippets and emits `dist/manifest.json` (also `/manifest.json` in dev). Keep `src/{component}.docs.tsx` and CSS usage headers in sync.

## CSS conventions

- **API & naming**: usage header first in each `src/{component}.css`; classes are `.sheerly-{component}` and `.sheerly-{component}-{part}`. Variants/sizes use `data-variant`/`data-size`; unset is the default unless `"default"` is accepted as an alias. Exclude `"false"` from boolean `data-*` selectors (`[data-x]:not([data-x="false"])`).
- **Sizing & typography**: geometry uses `calc(var(--sheerly-spacing) * N)`; typography uses tokens and `rem`/`em` with unitless `line-height`; leave `:root`/`html` `font-size` unset. `inline-flex` controls use `min-height` + `padding-block: 0`; square icon buttons keep `height` + `min-height`. Cap `field-sizing: content` textareas with `max-block-size` (e.g. `16lh`).
- **Scoped resets**: only tokens are global. Scope `box-sizing: border-box` to components and parts (`base-select` rows, `fieldset`, `label`, `.sheerly-scrollbar`); clear `margin: 0` on native checkbox/radio/switch inputs. Normalize substitute-tag defaults through explicit class groups, preserving native controls and focus visibility. Avoid `*`/prefix resets, `all: unset`, and reliance on consumer resets. Keep resets minimal and verify computed styles in Chrome with library CSS alone.
- **State & focus**: prefer native `:checked`, `:open`, `[hidden]`, `:disabled` with `data-state`/`aria-*` aliases; use `disabled`/`inert` to block activation. Use `focusgroup` (`menu nomemory`, `tablist nomemory`) for roving focus. Set `-webkit-tap-highlight-color: transparent` locally on interactive `:focus-visible`.
- **Glyphs & icons**: embedded glyphs use masked `::before`/`::after` keyed on `:empty`; SVG children override them. Keep text/state in the DOM, mark decorative SVGs `aria-hidden="true"`, and set `data-icon="inline-start" | "inline-end"` to tighten side padding.
- **Floating & modal layers**: use `popover="hint"` + `interestfor` for hover, invoker commands for click; keep tooltips hoverable. Scope anchors with `--sheerly-anchor-{component}`; inline `--sheerly-position-area` and `--sheerly-side-offset` set placement and gap. Surfaces are borderless (`foreground/10%` ring + shadow `-md`; `-lg` submenus/sheets; `-sm`/`-xs` small lifts). Modal `<dialog>` sets `overscroll-behavior: contain`; `::backdrop` sets `overflow: hidden; overscroll-behavior: contain`.
- **Scrollbars**: style `::-webkit-scrollbar` (8px track, 4px padded pill thumb, transparent track). Keep `scrollbar-width: thin` + `scrollbar-color` as the standard fallback and reset both to `auto` under `@supports selector(::-webkit-scrollbar)`.
- **Visuals, color & motion**: track **shadcn Nova** (`oklch` tokens, focus border + `0 0 0 3px ring/50%`, shadowless controls, ringed cards, tinted destructive states, `.dark &` at EOF). Use `color-mix(in oklab, ...)` with neutrals. Support `forced-colors: active` with system keywords (`Highlight`, `HighlightText`, `CanvasText`, `ButtonText`, `GrayText`). Gate spatial, entry/exit, and smooth-scroll motion under `prefers-reduced-motion: no-preference`; keep static end states visible. Put `allow-discrete` inside the `transition` shorthand (`display 0.2s allow-discrete`); a separate `transition-behavior` is hoisted by Lightning CSS and breaks exit animations in builds.
- **Comments**: short, factual, limited to non-obvious constraints (no shadcn or cross-file pointers). Sections use `/* --- Section title --- */` with explanation after.

## React wrappers

Hookless, side-effect-free classes, markup, and types only (docs inspect functions directly):

```tsx
export type XProps<T extends ElementType = 'div'> = PolymorphicProps<T, { 'data-variant'?: 'line' }>

export function X<T extends ElementType = 'div'>({ as, className, ...props }: XProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-x', className)} {...props} />
}
```

- Polymorphic by default with a semantic tag; generic default matches the `as ??` fallback. Component names (`Card`, `Tabs`, `Breadcrumb`) and element-specific attributes already on the default tag stay polymorphic.
- Fixed tags: tag-named wrappers (`Input`, `Select`, `Table`, …), native aliases (`Checkbox`/`Radio`/`Switch`/`Slider`, `Accordion`, `Sheet`, `AvatarImage`), invoker buttons, and checkable menu labels. `Toggle` wraps a checkbox in `<label>`; **`Button` stays polymorphic**.
- Put `data-*` literal unions in `Extra`; export composite parts together. Consumers import CSS themselves; `tsconfig.app.json` type-checks `src`.

## Docs explorer (`docs/`) & HTML pages

- **Component docs & state**: read the header of `src/utils/docs-kit.ts` before editing. `docs/component-docs.ts` discovers `src/*.docs.tsx` through `import.meta.glob` and injects each file's slug. Keep `props` to HTML attributes typed by the React wrappers; put only CSS custom properties and declarations in `css` (the Props panel renders Properties and CSS sections, and the manifest exposes `css`). Demos show full usage with static content; controls map to component attributes, CSS properties, or interactive state. Edit/clean URL state via the nuqs queue (remove inactive keys and invalid select values, keep unrelated params) and key previews by slug.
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
3. `src/{component}.docs.tsx` (`export default { … } satisfies ComponentDocs` with description, controls, HTML props, CSS properties, and demo) + section in `show-case.html`
4. If the component adds tokens, add them to the token lists in `style.html`
5. Run `node --run lint` and `node --run build`

## Adding a theme

1. Add `src/root.{theme}.css`; its header usage example uses `sheerly/lib/index.css` followed by `sheerly/lib/root.{theme}.css`.
2. Register `<link rel="stylesheet" ... data-theme-name="{Name}" disabled />` in `docs/index.html`, `style.html`, and `show-case.html`, sorted by theme name; add matching `<option>` entries to the theme selects in `style.html` and `show-case.html`.
3. The docs Theme menu reads `link[data-theme-name]` DOM order, so `docs/index.html` controls its order.

## Commands

- `node --run dev` — Vite docs/dev server
- `node --run lint` — oxlint
- `node --run build` — typecheck + build `lib/` and docs (`dist/`)
- `node --run build:lib` / `build:doc` — build one target (`tsc -b` + Vite)
- `node --run preview` — preview the docs build
