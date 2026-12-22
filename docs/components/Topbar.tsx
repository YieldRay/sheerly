import { Button } from '../../src/index'
import { ChevronRightIcon } from '../../src/utils/docs-icons.tsx'
import { ChevronLeftIcon, MenuIcon } from './icons.tsx'
import { OptionsMenu, type OptionsMenuProps } from './OptionsMenu.tsx'

export function Topbar({
  title,
  onPrev,
  onNext,
  ...options
}: {
  title: string
  onPrev: () => void
  onNext: () => void
} & Omit<OptionsMenuProps, 'className'>) {
  return (
    <div className="flex min-h-[60px] shrink-0 items-center gap-x-4 px-7 py-4 max-[900px]:px-5">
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

      <OptionsMenu className="ml-auto" {...options} />
    </div>
  )
}
