import { Select } from './index'
import { UNSET, NONE, ariaInvalidControl, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Select',
  description: 'A styled native select using the customizable select API (appearance: base-select). Options accept data-variant="destructive"; <optgroup><legend> groups options and <hr> renders a divider row.',
  controls: [
    {
      key: 'value', label: 'Value', type: 'select', default: '',
      options: [
        { label: 'Choose an option', value: '' },
        { label: 'Apple', value: '1' },
        { label: 'Banana', value: '2' },
        { label: 'Delete account', value: '4' },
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
    ariaInvalidControl,
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'data-size', type: '"sm" | "default" | "lg"', default: '"default"', desc: 'Size.' },
    { name: 'data-placeholder', type: 'boolean', default: NONE, desc: 'Mutes the trigger text for an empty-value placeholder option.' },
    { name: 'aria-invalid', type: '"true" | "false"', default: UNSET, desc: 'Shows the error ring.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the select.' },
  ],
  render(s) {
    return (
      <Select
        aria-label="Select option"
        data-size={s['data-size']}
        data-placeholder={!s.value || undefined}
        aria-invalid={s['aria-invalid']}
        disabled={s.disabled}
        value={s.value || ''}
        onChange={(e) => { s.value = e.target.value }}
      >
        <option value="">Choose an option</option>
        <optgroup label="Fruits">
          <option value="1">Apple</option>
          <option value="2">Banana</option>
        </optgroup>
        <hr />
        <optgroup label="Danger zone">
          <option value="4" data-variant="destructive">Delete account</option>
        </optgroup>
      </Select>
    )
  },
} satisfies ComponentDocs
