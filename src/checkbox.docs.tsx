import { Checkbox, Label } from './index'
import { UNSET, NONE, ariaInvalidControl, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Checkbox',
  description: 'A checkbox with checked, disabled and invalid states.',
  controls: [
    { key: 'checked', label: 'Checked', type: 'boolean' },
    ariaInvalidControl,
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'checked', type: 'boolean', default: NONE, desc: 'Checked state.' },
    { name: 'aria-invalid', type: '"true" | "false"', default: UNSET, desc: 'Shows the error ring.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the checkbox.' },
  ],
  render(s) {
    return (
      <div className="flex items-center gap-2">
        <Checkbox
          id="cb"
          checked={s.checked}
          onChange={(e) => { s.checked = e.target.checked }}
          aria-invalid={s['aria-invalid']}
          disabled={s.disabled}
        />
        <Label htmlFor="cb">Accept terms and conditions</Label>
      </div>
    )
  },
} satisfies ComponentDocs
