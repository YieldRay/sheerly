import { ToggleGroup, ToggleGroupItem } from './index'
import { UNSET, NONE, type ComponentDocs } from './utils/docs-kit'
import { ItalicIcon } from './utils/docs-icons'

export default {
  name: 'Toggle Group',
  description:
    'A row (or column) of two-state toggle items. Single mode uses radios sharing one name (exclusivity is native); multiple mode uses checkboxes. data-spacing="0" fuses items into a connected bar.',
  controls: [
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'outline',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Outline', value: 'outline' },
      ],
    },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'SM', value: 'sm' },
        { label: 'Default', value: 'default' },
        { label: 'LG', value: 'lg' },
      ],
    },
    {
      key: 'data-spacing', label: 'Spacing', type: 'select', default: '2',
      options: [
        { label: '2 (default)', value: '2' },
        { label: '1', value: '1' },
        { label: '0 (connected)', value: '0' },
      ],
    },
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical', value: 'vertical' },
      ],
    },
    { key: 'disabled', label: 'Middle item disabled', type: 'boolean' },
  ],
  props: [
    { name: 'data-variant', type: '"default" | "outline"', default: '"default"', desc: 'Item style; set on the group (flows to items).' },
    { name: 'data-size', type: '"sm" | "default" | "lg"', default: '"default"', desc: 'Item size — sm (28px), default (32px), lg (36px); on the group or per item.' },
    { name: 'data-spacing', type: 'number', default: '2', desc: 'Item gap in --sheerly-spacing units; 0 fuses items into a connected bar (merged borders, outer radii only).' },
    { name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', desc: 'Stacking direction (on the group).' },
    { name: 'name', type: 'string', default: UNSET, desc: 'Shared name on the radio inputs — gives single-select exclusivity.' },
    { name: 'checked', type: 'boolean', default: NONE, desc: 'Pressed state — on each item’s nested radio/checkbox input.' },
    { name: 'aria-pressed', type: '"true"', default: UNSET, desc: 'Pressed alias of :checked.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'On the nested input; disables the item. aria-disabled on the label only changes its appearance.' },
    { name: 'aria-invalid', type: '"true"', default: UNSET, desc: 'Destructive border + ring on the item.' },
    { name: 'data-icon', type: '"inline-start" | "inline-end"', default: UNSET, desc: 'On an svg child: tightens the padding on that side.' },
  ],
  render(s) {
    return (
      <div className="flex flex-col gap-4">
        <ToggleGroup
          aria-label="Text formatting"
          data-variant={s['data-variant']}
          data-size={s['data-size']}
          data-spacing={s['data-spacing']}
          data-orientation={s['data-orientation']}
        >
          <ToggleGroupItem aria-label="Toggle bold">
            <input type="checkbox" value="bold" defaultChecked />
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" /><path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" /></svg>
          </ToggleGroupItem>
          <ToggleGroupItem aria-label="Toggle italic">
            <input type="checkbox" value="italic" defaultChecked disabled={s.disabled} />
            <ItalicIcon />
          </ToggleGroupItem>
          <ToggleGroupItem aria-label="Toggle underline">
            <input type="checkbox" value="underline" />
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 4v6a6 6 0 0 0 12 0V4" /><line x1="4" x2="20" y1="20" y2="20" /></svg>
          </ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup
          aria-label="Text alignment"
          data-variant={s['data-variant']}
          data-size={s['data-size']}
          data-spacing={s['data-spacing']}
          data-orientation={s['data-orientation']}
        >
          {(['left', 'center', 'right'] as const).map((v, i) => (
            <ToggleGroupItem key={v}>
              <input
                type="radio"
                name="tg-align"
                value={v}
                defaultChecked={v === 'center'}
                disabled={s.disabled && i === 1}
              />
              {v[0].toUpperCase() + v.slice(1)}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
    )
  },
} satisfies ComponentDocs
