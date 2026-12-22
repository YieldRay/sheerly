import { Accordion, AccordionContent, AccordionGroup } from './index'
import { UNSET, NONE, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Accordion',
  description: 'A stack of native details items with exclusive-open behaviour.',
  controls: [
    { key: 'open', label: 'First open', type: 'boolean' },
    { key: 'disabled', label: 'Disable an item', type: 'boolean' },
  ],
  props: [
    { name: 'name', type: 'string', default: UNSET, desc: 'Shared name for exclusive open behaviour.' },
    { name: 'open', type: 'boolean', default: NONE, desc: 'Opens the item by default.' },
    { name: 'inert', type: 'boolean', default: NONE, desc: 'Disables pointer and keyboard activation (on the summary).' },
    { name: 'aria-disabled', type: '"true"', default: UNSET, desc: 'Disabled appearance only; use inert to prevent activation.' },
  ],
  render(s) {
    const items = (
      <>
        <Accordion
          name="faq"
          open={s.open}
          onToggle={(e) => { s.open = (e.currentTarget as HTMLDetailsElement).open }}
        >
          <summary>What are your shipping options?</summary>
          <AccordionContent>
            <p>We offer standard, express, and overnight shipping.</p>
          </AccordionContent>
        </Accordion>
        <Accordion name="faq">
          <summary inert={s.disabled} aria-disabled={s.disabled ? 'true' : undefined}>What is your return policy?</summary>
          <AccordionContent>
            <p>We accept returns within 30 days of purchase.</p>
          </AccordionContent>
        </Accordion>
      </>
    )
    return <AccordionGroup className="w-80">{items}</AccordionGroup>
  },
} satisfies ComponentDocs
