import { Progress, ProgressGroup, ProgressLabel, ProgressValue } from './index'
import { UNSET, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Progress',
  description: 'A native progress bar in five colors (green/red/amber alias success/error/warning) and three sizes. Compose label and value text with ProgressGroup, ProgressLabel, and ProgressValue.',
  controls: [
    { key: 'value', label: 'Value', type: 'text', default: '60' },
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Blue', value: 'blue' },
        { label: 'Success', value: 'success' },
        { label: 'Green', value: 'green' },
        { label: 'Error', value: 'error' },
        { label: 'Red', value: 'red' },
        { label: 'Warning', value: 'warning' },
        { label: 'Amber', value: 'amber' },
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
  ],
  props: [
    { name: 'value', type: 'number', default: UNSET, desc: 'Current value (0-max).' },
    { name: 'data-variant', type: '"default" | "blue" | "success" | "green" | "error" | "red" | "warning" | "amber"', default: '"default"', desc: 'Color variant; green/red/amber alias success/error/warning.' },
    { name: 'data-size', type: '"sm" | "default" | "lg"', default: '"default"', desc: 'sm (4px), default (8px), lg (12px).' },
  ],
  render(s) {
    return (
      <ProgressGroup className="w-70">
        <ProgressLabel htmlFor="progress-demo">Upload progress</ProgressLabel>
        <ProgressValue>{Number(s.value) || 0}%</ProgressValue>
        <Progress
          id="progress-demo"
          data-variant={s['data-variant']}
          data-size={s['data-size']}
          value={Number(s.value) || 0}
          max={100}
        />
      </ProgressGroup>
    )
  },
} satisfies ComponentDocs
