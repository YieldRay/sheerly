import { Textarea } from './index'
import { UNSET, NONE, ariaInvalidControl, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Textarea',
  description: 'A multi-line text field that auto-sizes to its content.',
  controls: [
    ariaInvalidControl,
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'value', type: 'string', default: UNSET, desc: 'Field value.' },
    { name: 'placeholder', type: 'string', default: UNSET, desc: 'Placeholder text.' },
    { name: 'aria-invalid', type: '"true" | "false"', default: UNSET, desc: 'Shows the error ring.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the field.' },
  ],
  render(s) {
    return (
      <Textarea
        className="w-75"
        aria-label="Message"
        placeholder="Write something..."
        aria-invalid={s['aria-invalid']}
        disabled={s.disabled}
      />
    )
  },
} satisfies ComponentDocs
