import { Spinner } from './index'
import type { ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Spinner',
  description: 'An animated loading spinner in four sizes. The glyph is embedded in CSS, so no <svg> child is needed.',
  controls: [
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'SM', value: 'sm' },
        { label: 'Default', value: 'default' },
        { label: 'MD', value: 'md' },
        { label: 'LG', value: 'lg' },
      ],
    },
  ],
  props: [{ name: 'data-size', type: '"sm" | "default" | "md" | "lg"', default: '"default"', desc: 'Size.' }],
  render(s) {
    return (
      <Spinner data-size={s['data-size']} role="status" aria-label="Loading" />
    )
  },
} satisfies ComponentDocs
