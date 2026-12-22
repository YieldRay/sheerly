import { Input, Label } from './index'
import { UNSET, NONE, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Label',
  description: 'A form label with an optional disabled (muted) state.',
  controls: [
    {
      key: 'data-disabled', label: 'Disabled', type: 'select',
      options: [
        { label: 'Unset', value: '' },
        { label: 'True', value: 'true' },
      ],
    },
  ],
  props: [
    { name: 'for', type: 'string', default: UNSET, desc: 'ID of the associated control.' },
    { name: 'data-disabled', type: '"true"', default: NONE, desc: 'Muted state.' },
  ],
  render(s) {
    return (
      <div className="flex w-70 flex-col gap-2">
        <Label htmlFor="label-demo" data-disabled={s['data-disabled']}>Username</Label>
        <Input id="label-demo" type="text" placeholder="Enter your username" />
      </div>
    )
  },
} satisfies ComponentDocs
