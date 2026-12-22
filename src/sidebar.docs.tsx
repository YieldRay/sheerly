import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuAction, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarSeparator, SidebarToggleState, SidebarTrigger, SidebarWrapper } from './index'
import { UNSET, NONE, type ComponentDocs } from './utils/docs-kit'
import { InboxIcon } from './utils/docs-icons'

export default {
  name: 'Sidebar',
  description:
    'An app-shell nav panel — header, scrollable groups of menu rows, footer — that collapses to a 3rem icon rail via a hidden checkbox, no JS.',
  controls: [
    { key: 'collapsed', label: 'Collapsed (icon rail)', type: 'boolean' },
    {
      key: 'data-size', label: 'Menu button size', type: 'select',
      options: [
        { label: 'Default', value: '' },
        { label: 'SM', value: 'sm' },
        { label: 'LG', value: 'lg' },
      ],
    },
  ],
  props: [
    { name: 'checked', type: 'boolean', default: NONE, desc: 'On .sheerly-sidebar-toggle-state: collapses the panel to the icon rail.' },
    { name: 'data-side', type: '"left" | "right"', default: '"left"', desc: 'Panel border edge; right also expects the panel after the inset in DOM.' },
    { name: 'data-size', type: '"sm" | "lg"', default: UNSET, desc: 'On .sheerly-sidebar-menu-button: row height 28 / 48px; unset uses the 32px base.' },
    { name: 'data-variant', type: '"outline"', default: UNSET, desc: 'On .sheerly-sidebar-menu-button: bordered surface.' },
    { name: 'aria-current', type: '"page"', default: UNSET, desc: 'Marks the active menu row (data-active is the alias).' },
    { name: 'data-size', type: '"md" | "sm"', default: '"md"', desc: 'On .sheerly-sidebar-menu-sub-button: sub-row text size.' },
    { name: 'data-show-on-hover', type: 'boolean', default: NONE, desc: 'On .sheerly-sidebar-menu-action: reveals the action on row hover/focus only.' },
  ],
  css: [
    { name: '--sheerly-side-offset', type: '<length>', default: 'calc(var(--sheerly-spacing) * 1.5)', desc: 'CSS var on .sheerly-sidebar-wrapper: gap of the collapsed rail tooltip.' },
  ],
  render(s) {
    const size = s['data-size'] || undefined
    return (
      <SidebarWrapper
        style={{
          minHeight: 0,
          height: 460,
          overflow: 'hidden',
          border: '1px solid var(--sheerly-border)',
          borderRadius: 'var(--sheerly-radius-lg)',
        }}
      >
        <SidebarToggleState
          id="sidebar-demo"
          checked={s.collapsed}
          onChange={(e) => { s.collapsed = e.target.checked }}
        />
        <Sidebar style={{ height: '100%' }}>
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton data-size="lg" href="#">
                  <InboxIcon />
                  <span>Acme Inc</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Platform</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton data-size={size} href="#" aria-current="page">
                      <InboxIcon />
                      <span>Playground</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton data-size={size} href="#">
                      <InboxIcon />
                      <span>Models</span>
                    </SidebarMenuButton>
                    <SidebarMenuBadge>6</SidebarMenuBadge>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton data-size={size} href="#">
                      <InboxIcon />
                      <span>Documentation</span>
                    </SidebarMenuButton>
                    <SidebarMenuAction data-show-on-hover aria-label="More" />
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton data-size={size} href="#">
                      <InboxIcon />
                      <span>Settings</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarSeparator />
            <SidebarGroup>
              <SidebarGroupLabel>Projects</SidebarGroupLabel>
              <SidebarGroupAction aria-label="Add project" />
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton data-size={size} href="#">
                      <InboxIcon />
                      <span>Design system</span>
                    </SidebarMenuButton>
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton href="#">Components</SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton href="#">Tokens</SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton data-size={size} href="#">
                  <InboxIcon />
                  <span>Account</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'calc(var(--sheerly-spacing) * 2)',
              padding: 'calc(var(--sheerly-spacing) * 2)',
              borderBottom: '1px solid var(--sheerly-border)',
            }}
          >
            <SidebarTrigger htmlFor="sidebar-demo" aria-label="Toggle sidebar" />
            <span style={{ fontSize: 14, fontWeight: 500 }}>Playground</span>
          </div>
          <div style={{ padding: 'calc(var(--sheerly-spacing) * 3)', fontSize: 12, color: 'var(--sheerly-muted-foreground)' }}>
            Main content. Toggle the icon rail with the panel button above.
          </div>
        </SidebarInset>
      </SidebarWrapper>
    )
  },
} satisfies ComponentDocs
