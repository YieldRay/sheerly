# AGENTS.md

## What this is

Sheerly is a CSS-only component library. No Tailwind. No shadcn runtime. Pure CSS custom properties (`--sheerly-*` tokens) with component classes (`.sheerly-*`).

## Commands

```bash
bun run dev      # Vite dev server
bun run build    # tsc -b && vite build
bun run lint     # oxlint
```

## Architecture

- `src/root.css` — Design tokens (colors, radii, spacing, shadows). Light in `:root`, dark in `.dark`.
- `src/{component}.css` — One file per component.
- `src/index.css` — Barrel that `@import`s root + all components.
- `index.html` — Static showcase of all components (no React rendering yet).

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
| `dialog.css` | `.sheerly-dialog` | `<dialog>` | `.showModal()` to open. Sub-classes: `-header`, `-title`, `-description`, `-body` (scrollable), `-footer` (sticky), `-close`. `@starting-style` animations. |
| `accordion.css` | `.sheerly-accordion` | `<details>` | Uses `name` attribute for exclusive open. `.sheerly-accordion-content` for body. |
| `slider.css` | `.sheerly-slider` | `<input type="range">` | Chrome-only `::-webkit-slider-*` pseudo-elements. |
| `progress.css` | `.sheerly-progress` | `<progress>` | Variants: default, blue, green/success, red/error, amber/warning. Sizes: sm/lg. |
| `kbd.css` | `.sheerly-kbd` | `<kbd>` | `.sheerly-kbd-group` for key combos. |
| `card.css` | `.sheerly-card` | `<div>` | Uses `--sheerly-card-spacing` var. Sub: `-header`, `-title`, `-description`, `-action`, `-content`, `-footer`. `data-size="sm"`. `data-direction="column"` on footer. |
| `table.css` | `.sheerly-table` | `<table>` | `.sheerly-table-container` for overflow scroll. Semantic HTML, no classes on inner elements. `data-state="selected"` on `<tr>`. |
| `badge.css` | `.sheerly-badge` | `<span>` | Pill-shaped. Variants: default, secondary, destructive, outline, ghost, success, warning, error, blue. |
| `separator.css` | `.sheerly-separator` | `<div>` | `data-orientation="vertical"` for vertical line. |
| `skeleton.css` | `.sheerly-skeleton` | `<div>` | Pulse animation. Set width/height/border-radius inline. |
| `spinner.css` | `.sheerly-spinner` | `<svg>` | Spin animation. Sizes: sm/default/md/lg. |
| `avatar.css` | `.sheerly-avatar` | `<div>` | Sizes: sm/default/lg/xl. `.sheerly-avatar-fallback` for initials. `.sheerly-avatar-group` for stacked avatars. |
| `tooltip.css` | `.sheerly-tooltip` | `<span>` wrapper | Uses `popover="hint"` + `interestfor` + anchor positioning. `.sheerly-tooltip-content` is the floating label. Position via `--sheerly-tooltip-position` custom property. |
| `tabs.css` | `.sheerly-tabs` | `<div>` | `.sheerly-tabs-list` (default or `data-variant="line"`), `.sheerly-tabs-trigger` (`aria-selected`/`data-state`), `.sheerly-tabs-content` (`[hidden]`). |
| `toggle.css` | `.sheerly-toggle` | `<button>` | `aria-pressed` / `data-state="on"`. Variants: default, outline. Sizes: sm/default/lg. |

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
- **Token naming:** `--sheerly-color-{name}`, `--sheerly-radius-{size}`, `--sheerly-shadow-{level}`, `--sheerly-space-{step}`, `--sheerly-focus-ring`.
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
4. Use tokens from `root.css` — never hardcode colors/radii.
5. Update the Components table in this file.
