import { Tabs, TabsContent, TabsList, TabsTrigger } from './index'
import { UNSET, NONE, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Tabs',
  description: 'A tabbed interface in a default or line variant. The list composes the Scroller: an overflowing tab bar stays on one line with prev/next chevrons that page through the row and settle on tab edges (mandatory snapping) — edge fades via data-affordance="fade". The chevrons float outside the list: reserve room around it (block padding for vertical lists), and inside a scrolling pane add contain: paint so they clip to it.',
  controls: [
    {
      key: 'active', label: 'Active tab', type: 'select', default: 'account',
      options: [
        { label: 'Account', value: 'account' },
        { label: 'Password', value: 'password' },
        { label: 'Notifications', value: 'notifications' },
        { label: 'Appearance', value: 'appearance' },
        { label: 'Billing', value: 'billing' },
        { label: 'Sessions', value: 'sessions' },
        { label: 'Security', value: 'security' },
        { label: 'Integrations', value: 'integrations' },
      ],
    },
    {
      key: 'data-variant', label: 'Variant', type: 'select',
      options: [
        { label: 'Default', value: '' },
        { label: 'Line', value: 'line' },
      ],
    },
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical', value: 'vertical' },
      ],
    },
    { key: 'narrow', label: 'Narrow (force overflow)', type: 'boolean' },
    { key: 'tall', label: 'Tall (force vertical overflow)', type: 'boolean' },
    {
      key: 'data-affordance', label: 'Affordance', type: 'select',
      options: [
        { label: 'Buttons', value: '' },
        { label: 'Fade', value: 'fade' },
        { label: 'None', value: 'none' },
      ],
    },
  ],
  props: [
    { name: 'data-variant', type: '"line"', default: UNSET, desc: 'Variant (on the list); omit for the default style.' },
    { name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', desc: 'On the root and the list for vertical: the root stacks list and panels side by side; the list switches the composed scroller to the block axis (up/down chevrons). Cap the list height to overflow.' },
    { name: 'data-affordance', type: '"fade" | "none"', default: UNSET, desc: 'On the list (with the sheerly-scroller class): overflow affordance — default (unset) generates chevrons that page through the row, "fade" gradient edge fades, "none" neither.' },
    { name: 'data-button-visibility', type: '"auto" | "always"', default: '"auto"', desc: 'On the list: chevron reveal; "auto" (default) follows the pointer — hover/focus on hover-capable devices, always-on for touch. "always" forces on.' },
    { name: 'aria-selected', type: '"true" | "false"', default: UNSET, desc: 'Marks the active trigger.' },
    { name: 'aria-disabled', type: '"true"', default: UNSET, desc: 'Disabled appearance; use disabled on button triggers to prevent activation.' },
    { name: 'data-icon', type: '"inline-start" | "inline-end"', default: UNSET, desc: 'On an svg child: tightens trigger padding on that side.' },
  ],
  css: [
    { name: 'contain', type: 'paint', default: NONE, desc: 'On a scrolling ancestor: set contain: paint so the floating chevrons clip to the pane instead of painting over surrounding chrome. Reserve room for the list inside it.' },
  ],
  render(s) {
    const active = s.active || 'account'
    const tabList: [string, string, string][] = [
      ['account', 'Account', 'Make changes to your account here.'],
      ['password', 'Password', 'Change your password here.'],
      ['notifications', 'Notifications', 'Configure notification channels and frequency.'],
      ['appearance', 'Appearance', 'Adjust theme, density, and motion.'],
      ['billing', 'Billing', 'Manage your plan and payment method.'],
      ['sessions', 'Sessions', 'Review and revoke active sessions.'],
      ['security', 'Security', 'Two-factor authentication and recovery codes.'],
      ['integrations', 'Integrations', 'Connected apps and webhooks.'],
    ]
    const body = tabList.find(([id]) => id === active)?.[2]
    const vertical = s['data-orientation'] === 'vertical'
    return (
      <Tabs
        className="w-100"
        data-orientation={s['data-orientation']}
        style={{
          ...(vertical ? { paddingBlock: '3rem' } : {}),
          ...(s.narrow && !vertical ? { maxWidth: '17rem' } : {}),
        }}
      >
        <TabsList
          data-orientation={s['data-orientation']}
          data-affordance={s['data-affordance'] || undefined}
          data-variant={s['data-variant']}
          style={vertical && s.tall ? { maxHeight: '13rem' } : undefined}
          aria-label="Account settings"
        >
          {tabList.map(([id, txt]) => (
            <TabsTrigger
              key={id}
              id={`tab-${id}`}
              type="button"
              aria-selected={active === id ? 'true' : 'false'}
              data-state={active === id ? 'active' : undefined}
              focusgroupstart={active === id ? '' : undefined}
              onClick={() => { s.active = id }}
            >
              {txt}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent aria-labelledby={`tab-${active}`} tabIndex={0}>
          <p className="py-2 text-sm">{body}</p>
        </TabsContent>
      </Tabs>
    )
  },
} satisfies ComponentDocs
