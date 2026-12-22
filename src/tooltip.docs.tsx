import { Button, Kbd, Tooltip, TooltipContent } from './index'
import { NONE, POSITION_AREA_OPTIONS, cssVars, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Tooltip',
  description: 'A hover/focus tooltip using popover="hint" + anchor positioning.',
  controls: [
    { key: '--sheerly-position-area', label: 'Position', type: 'select', default: 'block-start', options: POSITION_AREA_OPTIONS },
    { key: '--sheerly-side-offset', label: 'Side offset', type: 'text', default: 'calc(var(--sheerly-spacing) * 1.5)' },
    { key: '--sheerly-interest-delay', label: 'Delay', type: 'text', default: '0s' },
  ],
  props: [
    { name: 'interestfor', type: 'string', default: NONE, desc: 'id of the popover=hint content the trigger reveals on hover/focus.' },
    { name: 'popover', type: '"hint"', default: NONE, desc: 'Native popover attribute on .sheerly-tooltip-content.' },
  ],
  css: [
    { name: '--sheerly-position-area', type: '<position-area>', default: '"block-start"', desc: 'CSS var on the wrapper: placement relative to the anchor — any <position-area>, e.g. block-start, top, span-all, …' },
    { name: '--sheerly-side-offset', type: '<length>', default: 'calc(var(--sheerly-spacing) * 1.5)', desc: 'CSS var on the content: gap between the trigger and the tooltip.' },
    { name: '--sheerly-interest-delay', type: '<time> [<time>]', default: '"0s"', desc: 'CSS var on the wrapper or trigger: open [close] delay.' },
  ],
  render(s) {
    const style = cssVars(
      s,
      ['--sheerly-position-area', '--sheerly-interest-delay'],
      { '--sheerly-position-area': 'block-start', '--sheerly-interest-delay': '0s' },
    )
    const contentStyle = cssVars(s, ['--sheerly-side-offset'], { '--sheerly-side-offset': 'calc(var(--sheerly-spacing) * 1.5)' })
    // A unique anchor name needs no wrapper scope.
    const flatContentStyle = { ...style, positionAnchor: '--tip-flat', ...contentStyle } as React.CSSProperties
    return (
      <div className="flex gap-4">
        <Tooltip style={style}>
          <Button data-variant="secondary" interestfor="tip-1">Hover me</Button>
          <TooltipContent id="tip-1" popover="hint" style={contentStyle}>
            Add to library <Kbd>⌘K</Kbd>
          </TooltipContent>
        </Tooltip>
        <Button data-variant="secondary" interestfor="tip-2" style={{ anchorName: '--tip-flat' } as React.CSSProperties}>Hover me too</Button>
        <TooltipContent id="tip-2" popover="hint" style={flatContentStyle}>Second tooltip</TooltipContent>
      </div>
    )
  },
} satisfies ComponentDocs
