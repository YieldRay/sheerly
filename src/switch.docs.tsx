import { Label, Switch } from './index'
import { NONE, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Switch',
  description: 'A toggle switch built on a native checkbox with role="switch".',
  controls: [
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'SM', value: 'sm' },
      ],
    },
    { key: 'checked', label: 'Checked', type: 'boolean' },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'checked', type: 'boolean', default: NONE, desc: 'On/off state.' },
    { name: 'data-size', type: '"default" | "sm"', default: '"default"', desc: 'Size.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the switch.' },
  ],
  render(s) {
    return (
      <div className="flex items-center gap-2">
        <Switch
          id="sw"
          data-size={s['data-size']}
          checked={s.checked}
          onChange={(e) => { s.checked = e.target.checked }}
          disabled={s.disabled}
        />
        <Label htmlFor="sw">Notifications</Label>
      </div>
    )
  },
} satisfies ComponentDocs
