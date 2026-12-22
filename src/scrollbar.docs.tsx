import { Scrollbar } from './index'
import { NONE, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Scrollbar',
  description: 'A scroll container with a thin, theme-tinted scrollbar (matching the select picker).',
  controls: [
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'vertical',
      options: [
        { label: 'Vertical', value: 'vertical' },
        { label: 'Horizontal', value: 'horizontal' },
      ],
    },
  ],
  props: [
    { name: 'data-orientation', type: '"vertical" | "horizontal"', default: '"vertical"', desc: 'Applies the matching overflow (vertical/horizontal) so the class is enough.' },
  ],
  css: [
    { name: 'max-height', type: '<length>', default: NONE, desc: 'On a vertical scroll area: bound its height; add overflow-y when not using data-orientation="vertical".' },
    { name: 'max-width', type: '<length>', default: NONE, desc: 'On a horizontal scroll area: bound its width; add overflow-x when not using data-orientation="horizontal".' },
  ],
  render(s) {
    const horizontal = s['data-orientation'] === 'horizontal'
    if (horizontal) {
      return (
        <Scrollbar
          className="w-70 rounded-lg border border-(--sheerly-border) p-3"
          data-orientation="horizontal"
        >
          <div className="flex gap-3">
            {Array.from({ length: 12 }, (_, i) => (
              <div
                key={i}
                className="flex h-16 w-24 shrink-0 items-center justify-center rounded-md bg-(--sheerly-muted) text-sm"
              >
                Item {i + 1}
              </div>
            ))}
          </div>
        </Scrollbar>
      )
    }
    return (
      <Scrollbar
        className="w-70 max-h-40 rounded-lg border border-(--sheerly-border) p-3"
        data-orientation="vertical"
      >
        <div className="flex flex-col gap-2 text-sm">
          {Array.from({ length: 16 }, (_, i) => (
            <div key={i} className="rounded-md bg-(--sheerly-muted) px-3 py-2">
              Row {i + 1}
            </div>
          ))}
        </div>
      </Scrollbar>
    )
  },
} satisfies ComponentDocs
