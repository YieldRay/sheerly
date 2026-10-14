import { ChevronLeftIcon, ChevronRightIcon, MenuIcon } from './icons.tsx'
import { IconButton } from './IconButton.tsx'
import { Select } from '../../src/index'
import { type SnippetLang } from './CodePanel.tsx'
import { Toggle } from './Toggle.tsx'

/**
 * Center-column top bar. On wide screens it's a single row (hamburger, arrows,
 * title) and the three snippet/dark toggles live in the sidebar. On compact the
 * sidebar is hidden, so the toggles drop onto their own wrap-around row below.
 */
export function Topbar({
  title,
  onOpenDrawer,
  onPrev,
  onNext,
  dark,
  onToggleDark,
  theme,
  onThemeChange,
  lang,
  onToggleLang,
  sheerlyOnly,
  onToggleSheerlyOnly,
}: {
  title: string
  onOpenDrawer: () => void
  onPrev: () => void
  onNext: () => void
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
    <div className="flex min-h-[60px] shrink-0 flex-wrap items-center gap-x-4 gap-y-3 px-7 py-4 max-[900px]:px-5">
      {/* Hamburger opens the component nav drawer (sidebar hidden / medium + compact). */}
      <IconButton className="hidden max-[1100px]:inline-flex" onClick={onOpenDrawer} label="Open navigation">
        <MenuIcon />
      </IconButton>
      <div className="flex gap-1.5">
        <IconButton onClick={onPrev} label="Previous"><ChevronLeftIcon /></IconButton>
        <IconButton onClick={onNext} label="Next"><ChevronRightIcon /></IconButton>
      </div>
      <span className="text-sm font-medium text-docs-muted max-[900px]:hidden">{title}</span>

      {/* Snippet-view + dark toggles: hidden on wide (they're in the sidebar),
          a full-width wrap row whenever the sidebar is hidden (medium + compact). */}
      <div className="hidden w-full max-[1100px]:flex max-[1100px]:flex-wrap max-[1100px]:items-center max-[1100px]:justify-start max-[1100px]:gap-x-6 max-[1100px]:gap-y-2 max-[1100px]:border-t max-[1100px]:border-docs-border max-[1100px]:pt-3">
        <div className="flex items-center gap-2.5 text-[13px] text-docs-muted">
          <Toggle id="tb-dark" on={dark} onChange={onToggleDark} />
          <label htmlFor="tb-dark" className="cursor-pointer">Dark mode</label>
        </div>
        <div className="flex items-center gap-2.5 text-[13px] text-docs-muted">
          <Toggle id="tb-react" on={lang === 'react'} onChange={(v) => onToggleLang(v ? 'react' : 'html')} />
          <label htmlFor="tb-react" className="cursor-pointer">React code</label>
        </div>
        <div className="flex items-center gap-2.5 text-[13px] text-docs-muted">
          <Toggle id="tb-sheerly" on={sheerlyOnly} onChange={onToggleSheerlyOnly} />
          <label htmlFor="tb-sheerly" className="cursor-pointer">sheerly-* only</label>
        </div>
        <div className="flex items-center gap-2.5 text-[13px] text-docs-muted">
          <Select id="tb-theme" value={theme} onChange={(e) => onThemeChange(e.target.value)} aria-label="Theme">
            <option value="default">Default</option>
            <option value="terminal">Terminal</option>
            <option value="solarized">Solarized</option>
            <option value="catppuccin">Catppuccin</option>
            <option value="rosepine">Rosé Pine</option>
            <option value="gruvbox">Gruvbox</option>
            <option value="everforest">Everforest</option>
            <option value="kanagawa">Kanagawa</option>
            <option value="tokyonight">Tokyo Night</option>
            <option value="onedark">One Dark</option>
            <option value="github">GitHub</option>
            <option value="ayu">Ayu</option>
            <option value="nightowl">Night Owl</option>
            <option value="dracula">Dracula</option>
            <option value="nord">Nord</option>
          </Select>
          <label htmlFor="tb-theme" className="cursor-pointer">Theme</label>
        </div>
      </div>
    </div>
  )
}
