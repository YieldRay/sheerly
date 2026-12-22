import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './index'
import { UNSET, NONE, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Collapsible',
  description: 'A single expand/collapse panel on native details/summary — behavior only; trigger and content styling are up to you (for a styled version, see Accordion).',
  controls: [
    { key: 'open', label: 'Open', type: 'boolean' },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'open', type: 'boolean', default: NONE, desc: 'Opens the panel by default.' },
    { name: 'inert', type: 'boolean', default: NONE, desc: 'Disables pointer and keyboard activation (on the summary).' },
    { name: 'aria-disabled', type: '"true"', default: UNSET, desc: 'Disabled appearance only; use inert to prevent activation.' },
  ],
  render(s) {
    return (
      <Collapsible
        className="w-80"
        open={s.open}
        onToggle={(e) => { s.open = (e.currentTarget as HTMLDetailsElement).open }}
      >
        <CollapsibleTrigger className="flex items-center justify-between gap-4 py-2.5 text-sm font-medium" inert={s.disabled} aria-disabled={s.disabled ? 'true' : undefined}>
          Can I use this in my project?
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 text-(--sheerly-muted-foreground)"><path d="m7 15 5 5 5-5" /><path d="m7 9 5-5 5 5" /></svg>
        </CollapsibleTrigger>
        <CollapsibleContent className="text-sm text-(--sheerly-muted-foreground)">
          <p>Yes. Free to use for personal and commercial projects. No attribution required.</p>
        </CollapsibleContent>
      </Collapsible>
    )
  },
} satisfies ComponentDocs
