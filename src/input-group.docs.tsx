import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea, Kbd } from './index'
import { UNSET, NONE, ariaInvalidControl, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Input Group',
  description:
    'A bare input or textarea framed by addons — text, icons, kbd or buttons — on any side. The group owns the border and focus ring.',
  controls: [
    {
      key: 'data-align', label: 'Text addon align', type: 'select', default: 'inline-start',
      options: [
        { label: 'Inline start', value: 'inline-start' },
        { label: 'Inline end', value: 'inline-end' },
        { label: 'Block start', value: 'block-start' },
        { label: 'Block end', value: 'block-end' },
      ],
    },
    ariaInvalidControl,
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'data-align', type: '"inline-start" | "inline-end" | "block-start" | "block-end"', default: '"inline-start"', desc: 'Addon placement (on .sheerly-input-group-addon); block aligns stack the group into a column.' },
    { name: 'aria-invalid', type: '"true" | "false"', default: UNSET, desc: 'On the group (or a descendant): destructive border + ring.' },
    { name: 'data-disabled', type: '"true"', default: NONE, desc: 'On the group: dims and freezes it; a :disabled descendant does the same.' },
    { name: 'role', type: '"group"', default: UNSET, desc: 'On the group and addons; the React wrappers set it for you.' },
  ],
  render(s) {
    return (
      <div className="flex flex-col gap-6">
        <InputGroup className="w-75" aria-invalid={s['aria-invalid']}>
          <InputGroupInput
            aria-label="Website URL"
            type="text"
            placeholder="example.com"
            disabled={s.disabled}
          />
          <InputGroupAddon data-align={s['data-align']}>
            <InputGroupText>https://</InputGroupText>
          </InputGroupAddon>
          <InputGroupAddon data-align="inline-end">
            <InputGroupButton type="button">Go</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup className="w-75">
          <InputGroupTextarea defaultValue="Sheerly makes forms easy." aria-label="Comment" disabled={s.disabled} />
          <InputGroupAddon data-align="block-end">
            <InputGroupText>Markdown supported</InputGroupText>
            <Kbd className="ml-auto">⌘↵</Kbd>
          </InputGroupAddon>
        </InputGroup>
      </div>
    )
  },
} satisfies ComponentDocs
