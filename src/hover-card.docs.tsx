import { Avatar, AvatarFallback, Button, HoverCard, HoverCardContent } from './index'
import { NONE, POSITION_AREA_OPTIONS, cssVars, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Hover Card',
  description: 'For sighted users to preview content available behind a link — hover-triggered (popover="hint" + interestfor) with a neutral card surface.',
  controls: [
    { key: '--sheerly-position-area', label: 'Position', type: 'select', default: 'block-end', options: POSITION_AREA_OPTIONS },
    { key: '--sheerly-side-offset', label: 'Side offset', type: 'text', default: 'calc(var(--sheerly-spacing) * 1.5)' },
    { key: '--sheerly-interest-delay', label: 'Delay', type: 'text', default: '0.2s' },
  ],
  props: [
    { name: 'interestfor', type: 'string', default: NONE, desc: 'id of the popover=hint content the trigger reveals on hover/focus.' },
    { name: 'popover', type: '"hint"', default: NONE, desc: 'Native popover attribute on .sheerly-hover-card-content.' },
  ],
  css: [
    { name: '--sheerly-position-area', type: '<position-area>', default: '"block-end"', desc: 'CSS var on the wrapper: placement relative to the anchor — any <position-area>, e.g. block-end, top, span-all, …' },
    { name: '--sheerly-side-offset', type: '<length>', default: 'calc(var(--sheerly-spacing) * 1.5)', desc: 'CSS var on the content: gap between the trigger and the card.' },
    { name: '--sheerly-interest-delay', type: '<time> [<time>]', default: '"0.2s"', desc: 'CSS var on the wrapper or trigger: trigger interest-delay (open [close]).' },
  ],
  render(s) {
    const style = cssVars(s, ['--sheerly-position-area', '--sheerly-interest-delay'], { '--sheerly-position-area': 'block-end', '--sheerly-interest-delay': '0.2s' })
    const contentStyle = cssVars(s, ['--sheerly-side-offset'], { '--sheerly-side-offset': 'calc(var(--sheerly-spacing) * 1.5)' })
    return (
      <HoverCard style={style}>
        <Button data-variant="link" interestfor="$hc">@nextjs</Button>
        <HoverCardContent id="$hc" popover="hint" style={{ width: 320, maxWidth: 'none', ...contentStyle }}>
          <div className="flex gap-4">
            <Avatar>
              <AvatarFallback>VC</AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1">
              <h4 className="text-sm font-semibold leading-none">@nextjs</h4>
              <p className="text-sm">The React Framework – created and maintained by @vercel.</p>
              <span className="text-xs text-(--sheerly-muted-foreground)">Joined December 2021</span>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    )
  },
} satisfies ComponentDocs
