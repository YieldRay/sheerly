import type { CSSProperties } from 'react'
import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from '../../src/index'
import { type SnippetLang } from './CodePanel.tsx'
import { SettingsIcon } from './icons.tsx'

// The theme list is read live from the theme stylesheets declared in
// docs/index.html (`<link data-theme-name="…">`); the attribute value doubles
// as the display label. "default" = every link disabled.
const THEMES = [
  { value: 'default', label: 'Default' },
  ...Array.from(document.querySelectorAll<HTMLLinkElement>('link[data-theme-name]')).map((link) => {
    const name = link.dataset.themeName ?? ''
    return { value: name, label: name }
  }),
]

/**
 * The docs options (dark mode, snippet view, theme) as one Sheerly dropdown
 * menu, opened from the gear button at the right end of the topbar. Toggles
 * are checkbox items (the menu stays open); the theme picker is a radio-item
 * submenu. Single implementation for every breakpoint.
 */
export function OptionsMenu({
  className,
  dark,
  onToggleDark,
  theme,
  onThemeChange,
  lang,
  onToggleLang,
  sheerlyOnly,
  onToggleSheerlyOnly,
}: {
  className?: string
  dark: boolean
  onToggleDark: (v: boolean) => void
  theme: string
  onThemeChange: (v: string) => void
  lang: SnippetLang
  onToggleLang: (v: SnippetLang) => void
  sheerlyOnly: boolean
  onToggleSheerlyOnly: (v: boolean) => void
}) {
  return (
    <DropdownMenu className={className}>
      <Button type="button" data-variant="ghost" data-size="icon-sm" commandfor="docs-options" command="toggle-popover" aria-haspopup="menu" aria-label="Options">
        <SettingsIcon />
      </Button>
      {/* Right-aligned under the gear (span-inline-start hugs the trigger's
          inline-end edge). */}
      <DropdownMenuContent
        id="docs-options"
        popover=""
        role="menu"
        style={{ '--sheerly-position-area': 'block-end span-inline-start' } as CSSProperties}
      >
        <DropdownMenuGroup role="group">
          <DropdownMenuCheckboxItem>
            <input type="checkbox" checked={dark} onChange={(e) => onToggleDark(e.target.checked)} />
            Dark mode
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>
            <input type="checkbox" checked={lang === 'react'} onChange={(e) => onToggleLang(e.target.checked ? 'react' : 'html')} />
            React code
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>
            <input type="checkbox" checked={sheerlyOnly} onChange={(e) => onToggleSheerlyOnly(e.target.checked)} />
            sheerly-* only
          </DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuSub>
          <DropdownMenuSubTrigger popoverTarget="docs-theme" popoverTargetAction="toggle" aria-haspopup="menu">
            Theme
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent id="docs-theme" popover="" role="menu" aria-label="Theme">
            {THEMES.map((t) => (
              <DropdownMenuRadioItem key={t.value}>
                <input type="radio" name="docs-theme" value={t.value} checked={theme === t.value} onChange={() => onThemeChange(t.value)} />
                {t.label}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
