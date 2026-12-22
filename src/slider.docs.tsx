import { Slider } from './index'
import { UNSET, NONE, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Slider',
  description: 'A native range input styled as a slider.',
  controls: [
    { key: 'value', label: 'Value', type: 'text', default: '50' },
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical', value: 'vertical' },
      ],
    },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'value', type: 'number', default: UNSET, desc: 'Current value.' },
    { name: 'min', type: 'number', default: '0', desc: 'Minimum value.' },
    { name: 'max', type: 'number', default: '100', desc: 'Maximum value.' },
    { name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', desc: 'Vertical puts min at the bottom; set your own height.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the slider.' },
  ],
  render(s) {
    const vertical = s['data-orientation'] === 'vertical'
    return (
      <Slider
        className={vertical ? 'h-40' : 'w-70'}
        aria-label="Volume"
        min={0}
        max={100}
        value={Number(s.value) || 0}
        onChange={(e) => { s.value = e.target.value }}
        disabled={s.disabled}
        data-orientation={s['data-orientation']}
      />
    )
  },
} satisfies ComponentDocs
