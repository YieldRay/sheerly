import { Separator } from './index'
import type { ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Separator',
  description: 'A thin dividing line, horizontal or vertical.',
  controls: [
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical', value: 'vertical' },
      ],
    },
  ],
  props: [{ name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', desc: 'Line direction.' }],
  render(s) {
    if (s['data-orientation'] === 'vertical') {
      return (
        <div className="flex h-6 items-center gap-3">
          <span className="text-sm">Docs</span>
          <Separator data-orientation="vertical" />
          <span className="text-sm">Source</span>
        </div>
      )
    }
    return (
      <div className="w-70">
        <p className="text-sm">Above</p>
        <Separator className="my-2" />
        <p className="text-sm">Below</p>
      </div>
    )
  },
} satisfies ComponentDocs
