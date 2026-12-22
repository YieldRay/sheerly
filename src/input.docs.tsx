import { Input } from './index'
import { UNSET, NONE, ariaInvalidControl, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Input',
  description: 'A single-line text field in three sizes, with error and disabled states.',
  controls: [
    {
      key: 'type', label: 'Type', type: 'select', default: 'text',
      options: [
        { label: 'Text', value: 'text' },
        { label: 'Email', value: 'email' },
        { label: 'Password', value: 'password' },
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
    { name: 'type', type: 'string', default: '"text"', desc: 'Native input type.' },
    { name: 'value', type: 'string', default: UNSET, desc: 'Field value.' },
    { name: 'placeholder', type: 'string', default: UNSET, desc: 'Placeholder text.' },
    { name: 'data-size', type: '"sm" | "default" | "lg"', default: '"default"', desc: 'sm (28px), default (32px), lg (36px).' },
    { name: 'aria-invalid', type: '"true" | "false"', default: UNSET, desc: 'Shows the destructive error ring.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the field.' },
  ],
  render(s) {
    return (
      <Input
        className="w-65"
        aria-label="Email"
        type={s.type}
        placeholder="Email"
        data-size={s['data-size']}
        aria-invalid={s['aria-invalid']}
        disabled={s.disabled}
      />
    )
  },
} satisfies ComponentDocs
