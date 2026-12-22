import { Button, Input, Label, Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle } from './index'
import { NONE, POSITION_AREA_OPTIONS, cssVars, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Popover',
  description: 'Displays rich content in a floating panel, triggered by a button (command/commandfor + anchor positioning).',
  controls: [
    { key: '--sheerly-position-area', label: 'Position', type: 'select', default: 'block-end', options: POSITION_AREA_OPTIONS },
    { key: '--sheerly-side-offset', label: 'Side offset', type: 'text', default: 'calc(var(--sheerly-spacing) * 1.5)' },
  ],
  props: [
    { name: 'command', type: '"toggle-popover" | "show-popover" | "hide-popover"', default: NONE, desc: 'Invoker command on the trigger/close button.' },
    { name: 'commandfor', type: 'string', default: NONE, desc: 'id of the popover the button controls.' },
    { name: 'popover', type: '"auto" | "manual"', default: '"auto"', desc: 'Native popover attribute on .sheerly-popover-content.' },
  ],
  css: [
    { name: '--sheerly-position-area', type: '<position-area>', default: '"block-end"', desc: 'CSS var on the wrapper: placement relative to the anchor — any <position-area>, e.g. block-end, top, span-all, …' },
    { name: '--sheerly-side-offset', type: '<length>', default: 'calc(var(--sheerly-spacing) * 1.5)', desc: 'CSS var on the content: gap between the anchor and the panel.' },
  ],
  render(s) {
    const style = cssVars(s, ['--sheerly-position-area'], { '--sheerly-position-area': 'block-end' })
    const contentStyle = cssVars(s, ['--sheerly-side-offset'], { '--sheerly-side-offset': 'calc(var(--sheerly-spacing) * 1.5)' })
    return (
      <Popover style={style}>
        <Button data-variant="outline" commandfor="$pop" command="toggle-popover">Open popover</Button>
        <PopoverContent id="$pop" popover="" style={{ width: 320, maxWidth: 'none', ...contentStyle }}>
          <PopoverHeader>
            <PopoverTitle>Dimensions</PopoverTitle>
            <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
          </PopoverHeader>
          <div className="grid gap-2" style={{ marginTop: 12 }}>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="pop-w">Width</Label>
              <Input className="col-span-2 h-8" id="pop-w" defaultValue="100%" />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="pop-maxw">Max. width</Label>
              <Input className="col-span-2 h-8" id="pop-maxw" defaultValue="300px" />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="pop-h">Height</Label>
              <Input className="col-span-2 h-8" id="pop-h" defaultValue="25px" />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="pop-maxh">Max. height</Label>
              <Input className="col-span-2 h-8" id="pop-maxh" defaultValue="none" />
            </div>
          </div>
        </PopoverContent>
      </Popover>
    )
  },
} satisfies ComponentDocs
