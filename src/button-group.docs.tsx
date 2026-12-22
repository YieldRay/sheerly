import { Button, ButtonGroup, ButtonGroupSeparator, ButtonGroupText, Input } from './index'
import { UNSET, type ComponentDocs } from './utils/docs-kit'
import { PlusIcon } from './utils/docs-icons'

export default {
  name: 'Button Group',
  description:
    'A container that fuses related buttons — or buttons with an input, select or text — into one bar. Nest groups to space sub-groups apart.',
  controls: [
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'outline',
      options: [
        { label: 'Outline', value: 'outline' },
        { label: 'Secondary', value: 'secondary' },
      ],
    },
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical', value: 'vertical' },
      ],
    },
  ],
  props: [
    { name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', desc: 'Stacking direction (on the root).' },
    { name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"vertical"', desc: 'Divider direction (on .sheerly-button-group-separator).' },
    { name: 'role', type: '"group"', default: UNSET, desc: 'On the root; the React wrapper sets it for you.' },
  ],
  render(s) {
    const vertical = s['data-orientation'] === 'vertical'
    return (
      <div className="flex flex-col gap-6">
        <ButtonGroup aria-label="Button group" data-orientation={s['data-orientation']}>
          <Button data-variant={s['data-variant']} type="button">Button</Button>
          <ButtonGroupSeparator data-orientation={vertical ? 'horizontal' : undefined} />
          <Button data-variant={s['data-variant']} type="button">Group</Button>
          <Button data-variant={s['data-variant']} data-size="icon" type="button" aria-label="Add">
            <PlusIcon />
          </Button>
        </ButtonGroup>
        <ButtonGroup aria-label="Filter group" data-orientation={s['data-orientation']}>
          <ButtonGroupText>Sort by</ButtonGroupText>
          <Input type="text" placeholder="Type to filter…" aria-label="Filter" />
          <Button data-variant={s['data-variant']} type="button">Apply</Button>
        </ButtonGroup>
      </div>
    )
  },
} satisfies ComponentDocs
