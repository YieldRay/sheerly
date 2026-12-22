import { Kbd, KbdGroup } from './index'
import type { ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Kbd',
  description: 'Keyboard key hints, optionally grouped into a combo.',
  controls: [],
  props: [],
  render() {
    return (
      <div className="flex items-center gap-4">
        <Kbd>Esc</Kbd>
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </div>
    )
  },
} satisfies ComponentDocs
