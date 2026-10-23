import { Button } from '../../src/index'
import { ChevronLeftIcon, ChevronRightIcon, MenuIcon } from './icons.tsx'
import { type SnippetLang } from './CodePanel.tsx'
import { OptionsMenu } from './OptionsMenu.tsx'

/**
 * Center-column top bar: hamburger (when the sidebar is hidden), prev/next
 * arrows, the component title, and the docs options menu (gear) at the right
 * end — the same single options implementation at every breakpoint.
 */
export function Topbar({
  title,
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
    <div className="flex min-h-[60px] shrink-0 items-center gap-x-4 px-7 py-4 max-[900px]:px-5">
      {/* Hamburger opens the component nav drawer (sidebar hidden / medium + compact). */}
      <Button type="button" data-variant="ghost" data-size="icon-sm" className="docs-nav-trigger" commandfor="docs-navigation" command="show-modal" aria-haspopup="dialog" aria-label="Open navigation">
        <MenuIcon />
      </Button>
      <div className="flex gap-1.5">
        <Button type="button" data-variant="ghost" data-size="icon-sm" onClick={onPrev} aria-label="Previous">
          <ChevronLeftIcon />
        </Button>
        <Button type="button" data-variant="ghost" data-size="icon-sm" onClick={onNext} aria-label="Next">
          <ChevronRightIcon />
        </Button>
      </div>
      <span className="text-sm font-medium text-muted-foreground max-[900px]:hidden">{title}</span>

      <OptionsMenu
        className="ml-auto"
        dark={dark}
        onToggleDark={onToggleDark}
        theme={theme}
        onThemeChange={onThemeChange}
        lang={lang}
        onToggleLang={onToggleLang}
        sheerlyOnly={sheerlyOnly}
        onToggleSheerlyOnly={onToggleSheerlyOnly}
      />
    </div>
  )
}
