import { Toggle } from './index'
import { NONE, type ComponentDocs } from './utils/docs-kit'
import { ItalicIcon } from './utils/docs-icons'

export default {
  name: 'Toggle',
  description: 'A two-state (on / off) button. State lives in a nested checkbox, so it toggles with no JS — the label reflects :checked via :has(:checked).',
  controls: [
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'default',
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
    { key: 'checked', label: 'Pressed', type: 'boolean' },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'data-variant', type: '"default" | "outline"', default: '"default"', desc: 'Visual style.' },
    { name: 'data-size', type: '"sm" | "default" | "lg"', default: '"default"', desc: 'sm (28px), default (32px), lg (36px).' },
    { name: 'checked', type: 'boolean', default: NONE, desc: 'Pressed state — on the nested <input type="checkbox">.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the toggle.' },
  ],
  render(s) {
    return (
      <div focusgroup="toolbar wrap" aria-label="Text formatting" className="flex gap-2">
        <Toggle
          data-variant={s['data-variant']}
          data-size={s['data-size']}
          pressed={s.checked}
          onPressedChange={(pressed) => { s.checked = pressed }}
          disabled={s.disabled}
        >
          <ItalicIcon data-icon="inline-start" />
          Italic
        </Toggle>
        <Toggle data-variant={s['data-variant']} data-size={s['data-size']}>
          Bold
        </Toggle>
        <Toggle data-variant={s['data-variant']} data-size={s['data-size']}>
          Underline
        </Toggle>
      </div>
    )
  },
} satisfies ComponentDocs
