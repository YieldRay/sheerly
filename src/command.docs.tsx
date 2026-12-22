import { Button, Command, CommandDialog, CommandEmpty, CommandGroup, CommandGroupHeading, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from './index'
import { UNSET, NONE, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Command',
  description:
    'A command palette: a search input over grouped, scrollable items. Static markup only — filtering is consumer-side: toggle hidden on items (a group with no visible items hides itself) and show the -empty part when nothing matches.',
  controls: [
    { key: 'query', label: 'Query (filters live)', type: 'text', default: '' },
    { key: 'checked', label: 'Checked item', type: 'boolean' },
    { key: 'disabled', label: 'Disable an item', type: 'boolean' },
  ],
  props: [
    { name: 'hidden', type: 'boolean', default: NONE, desc: 'On items you filter out; a group whose items are all hidden hides itself. Also toggles .sheerly-command-empty.' },
    { name: 'data-selected', type: '"true"', default: UNSET, desc: 'Selected item surface (alias aria-selected="true"); :hover / :focus-visible match it.' },
    { name: 'data-checked', type: '"true"', default: UNSET, desc: 'Trailing check glyph (alias aria-checked="true"); suppressed when the item has a shortcut.' },
    { name: 'aria-disabled', type: '"true"', default: UNSET, desc: 'Disables an item (alias of disabled / data-disabled="true").' },
    { name: 'closedby', type: '"any"', default: UNSET, desc: 'On the dialog: Esc + backdrop-click close.' },
  ],
  render(s) {
    const q = String(s.query || '').trim().toLowerCase()
    const show = (label: string) => !q || label.toLowerCase().includes(q)
    const suggestions = ['Calendar', 'Search Emoji', 'Calculator']
    const settings = [
      { label: 'Profile', shortcut: '⌘P' },
      { label: 'Billing', shortcut: '⌘B' },
      { label: 'Settings', shortcut: '⌘S' },
    ]
    const visSugg = suggestions.filter(show)
    const visSet = settings.filter((i) => show(i.label))
    return (
      <>
        <Button data-variant="outline" commandfor="$command" command="show-modal">Open command palette</Button>
        <CommandDialog id="$command" closedby="any" aria-label="Command palette">
          <Command>
            <CommandInput
              placeholder="Type a command or search…"
              value={s.query}
              onChange={(e) => { s.query = e.target.value }}
            />
            <CommandList>
              <CommandEmpty hidden={visSugg.length + visSet.length > 0}>
                No results found.
              </CommandEmpty>
              <CommandGroup>
                <CommandGroupHeading>Suggestions</CommandGroupHeading>
                {suggestions.map((label, i) => (
                  <CommandItem
                    key={label}
                    hidden={!show(label)}
                    data-selected={i === 0 || undefined}
                    data-checked={label === 'Calendar' && s.checked ? true : undefined}
                  >
                    {label}
                  </CommandItem>
                ))}
              </CommandGroup>
              {visSugg.length > 0 && visSet.length > 0 && <CommandSeparator />}
              <CommandGroup>
                <CommandGroupHeading>Settings</CommandGroupHeading>
                {settings.map((i) => (
                  <CommandItem
                    key={i.label}
                    hidden={!show(i.label)}
                    aria-disabled={i.label === 'Settings' && s.disabled ? 'true' : undefined}
                  >
                    {i.label}
                    <CommandShortcut>{i.shortcut}</CommandShortcut>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
      </>
    )
  },
} satisfies ComponentDocs
