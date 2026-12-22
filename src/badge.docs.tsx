import { Badge } from './index'
import { UNSET, type ComponentDocs } from './utils/docs-kit'
import { PlusIcon } from './utils/docs-icons'

export default {
  name: 'Badge',
  description: 'A small pill-shaped label in ten color variants.',
  controls: [
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Secondary', value: 'secondary' },
        { label: 'Destructive', value: 'destructive' },
        { label: 'Outline', value: 'outline' },
        { label: 'Ghost', value: 'ghost' },
        { label: 'Link', value: 'link' },
        { label: 'Success', value: 'success' },
        { label: 'Warning', value: 'warning' },
        { label: 'Error', value: 'error' },
        { label: 'Blue', value: 'blue' },
      ],
    },
  ],
  props: [
    { name: 'data-variant', type: '"default" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "blue"', default: '"default"', desc: 'Color variant. Hover states apply when rendered as a link.' },
    { name: 'data-icon', type: '"inline-start" | "inline-end"', default: UNSET, desc: 'On an svg child: tightens the padding on that side.' },
    { name: 'aria-invalid', type: '"true"', default: UNSET, desc: 'Destructive border + ring.' },
  ],
  render(s) {
    return (
      <Badge data-variant={s['data-variant']}>
        <PlusIcon data-icon="inline-start" />
        Badge
      </Badge>
    )
  },
} satisfies ComponentDocs
