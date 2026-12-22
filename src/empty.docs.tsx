import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from './index'
import { UNSET, type ComponentDocs } from './utils/docs-kit'
import { InboxIcon } from './utils/docs-icons'

export default {
  name: 'Empty',
  description: 'An empty state with media, title, description, and actions.',
  controls: [
    {
      key: 'data-variant', label: 'Variant', type: 'select',
      options: [
        { label: 'Default', value: '' },
        { label: 'Outline', value: 'outline' },
      ],
    },
  ],
  props: [
    { name: 'data-variant', type: '"outline"', default: UNSET, desc: 'On .sheerly-empty: shows the 1px dashed border.' },
    { name: 'data-variant', type: '"icon"', default: UNSET, desc: 'On .sheerly-empty-media: renders a 32px muted icon tile.' },
  ],
  render(s) {
    return (
      <Empty data-variant={s['data-variant']}>
        <EmptyHeader>
          <EmptyMedia data-variant="icon"><InboxIcon /></EmptyMedia>
          <EmptyTitle>No Projects Yet</EmptyTitle>
          <EmptyDescription>You haven't created any projects yet. Get started by creating your first project.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button type="button">Create Project</Button>
          <Button type="button" data-variant="outline">Import Project</Button>
        </EmptyContent>
      </Empty>
    )
  },
} satisfies ComponentDocs
