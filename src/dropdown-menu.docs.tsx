import { Button, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger } from './index'
import { UNSET, NONE, autofocusItem, POSITION_AREA_OPTIONS, cssVars, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Dropdown Menu',
  description:
    'A click-triggered menu built on the native popover API (command/commandfor) + anchor positioning. Submenus are nested popovers opened by their own sub-trigger invoker.',
  controls: [
    { key: '--sheerly-position-area', label: 'Position', type: 'select', default: 'block-end', options: POSITION_AREA_OPTIONS },
    { key: '--sheerly-side-offset', label: 'Side offset', type: 'text', default: 'var(--sheerly-spacing)' },
  ],
  props: [
    { name: 'command', type: '"toggle-popover" | "show-popover" | "hide-popover"', default: NONE, desc: 'Invoker command on the root trigger or item; sub-triggers use popovertarget.' },
    { name: 'commandfor', type: 'string', default: NONE, desc: 'id of the root menu the button controls.' },
    { name: 'popover', type: '"auto" | "manual"', default: '"auto"', desc: 'Native popover attribute on .sheerly-dropdown-menu-content.' },
    { name: 'autofocus', type: 'boolean', default: NONE, desc: 'On the first item of a top-level menu: the platform moves focus there when the popover opens, so arrows work immediately; submenus keep focus on their trigger.' },
    { name: 'aria-expanded', type: '"true" | "false"', default: NONE, desc: 'On the invoker: the platform does not manage it — set it from your state; it also drives the pressed look.' },
    { name: 'data-variant', type: '"destructive"', default: UNSET, desc: 'Destructive styling on a .sheerly-dropdown-menu-item.' },
    { name: 'popovertarget', type: 'string', default: NONE, desc: 'On a .sheerly-dropdown-menu-sub-trigger: id of the submenu it opens (use with popovertargetaction="toggle").' },
  ],
  css: [
    { name: '--sheerly-position-area', type: '<position-area>', default: '"block-end"', desc: 'CSS var on the wrapper: placement relative to the anchor — any <position-area>, e.g. block-end, top, span-all, …' },
    { name: '--sheerly-side-offset', type: '<length>', default: 'var(--sheerly-spacing)', desc: 'CSS var on the content: gap from the anchor (block margin on top-level menus, inline margin on submenus).' },
  ],
  render(s) {
    const style = cssVars(s, ['--sheerly-position-area'], { '--sheerly-position-area': 'block-end' })
    const contentStyle = cssVars(s, ['--sheerly-side-offset'], { '--sheerly-side-offset': 'var(--sheerly-spacing)' })
    return (
      <DropdownMenu style={style}>
        <Button data-variant="outline" commandfor="$menu" command="toggle-popover" aria-haspopup="menu">Open</Button>
        <DropdownMenuContent id="$menu" popover="" role="menu" style={contentStyle}>
          <DropdownMenuGroup role="group">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuItem {...autofocusItem} role="menuitem" commandfor="$menu" command="hide-popover">
              Profile
              <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem role="menuitem" commandfor="$menu" command="hide-popover">
              Billing
              <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem role="menuitem" commandfor="$menu" command="hide-popover" disabled>
              Settings
              <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup role="group">
            <DropdownMenuItem role="menuitem" commandfor="$menu" command="hide-popover">Team</DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger role="menuitem" popoverTarget="$submenu" popoverTargetAction="toggle" aria-haspopup="menu">Invite users</DropdownMenuSubTrigger>
              <DropdownMenuSubContent id="$submenu" popover="" role="menu" style={contentStyle}>
                <DropdownMenuItem role="menuitem" commandfor="$menu" command="hide-popover">Email</DropdownMenuItem>
                <DropdownMenuItem role="menuitem" commandfor="$menu" command="hide-popover">Message</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem role="menuitem" commandfor="$menu" command="hide-popover">More...</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem>
            <input type="checkbox" defaultChecked /> Mark as Read
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>
            <input type="checkbox" /> Mute Conversation
          </DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          <DropdownMenuGroup role="group" aria-label="Label as">
            <DropdownMenuLabel>Label as…</DropdownMenuLabel>
            <DropdownMenuRadioItem>
              <input type="radio" name="$label" defaultChecked /> Personal
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem>
              <input type="radio" name="$label" /> Work
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem>
              <input type="radio" name="$label" /> Other
            </DropdownMenuRadioItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem role="menuitem" data-variant="destructive" commandfor="$menu" command="hide-popover">Log out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  },
} satisfies ComponentDocs
