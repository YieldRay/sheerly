import { ChevronLeftIcon, ChevronRightIcon, MenuIcon } from './icons.tsx'
import { IconButton } from './IconButton.tsx'
import { Toggle } from './Toggle.tsx'

/** Center-column top bar: compact hamburger, prev/next arrows, title, dark toggle. */
export function Topbar({
  title,
  onOpenDrawer,
  onPrev,
  onNext,
  dark,
  onToggleDark,
}: {
  title: string
  onOpenDrawer: () => void
  onPrev: () => void
  onNext: () => void
  dark: boolean
  onToggleDark: (v: boolean) => void
}) {
  return (
    <div className="flex h-[60px] shrink-0 items-center gap-4 px-7 py-4 max-[900px]:px-5">
      {/* Hamburger opens the component nav drawer (compact only). */}
      <IconButton className="hidden max-[900px]:inline-flex" onClick={onOpenDrawer} label="Open navigation">
        <MenuIcon />
      </IconButton>
      <div className="flex gap-1.5">
        <IconButton onClick={onPrev} label="Previous"><ChevronLeftIcon /></IconButton>
        <IconButton onClick={onNext} label="Next"><ChevronRightIcon /></IconButton>
      </div>
      <span className="text-sm font-medium text-docs-muted max-[900px]:hidden">{title}</span>
      {/* Dark-mode toggle lives in the sidebar on wide screens; surface it in the
          topbar on compact where the sidebar is hidden. */}
      <div className="ml-auto hidden max-[900px]:block">
        <Toggle on={dark} onChange={onToggleDark} />
      </div>
    </div>
  )
}
