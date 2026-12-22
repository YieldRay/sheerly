import { Button, Scroller } from './index'
import { UNSET, NONE, cssVars, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Scroller',
  description: 'A generic overflow container: the scrollbar is hidden and browser-generated chevron buttons appear while their direction has more content — on hover/keyboard focus for hover-capable pointers, always on touch. data-affordance="fade" swaps them for scroll-driven gradient edge fades. The chevrons float just outside the frame: leave the scroller room, and inside a scrolling pane add contain: paint so they clip to it.',
  controls: [
    {
      key: 'data-affordance', label: 'Affordance', type: 'select',
      options: [
        { label: 'Buttons', value: '' },
        { label: 'Fade', value: 'fade' },
        { label: 'None', value: 'none' },
      ],
    },
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical', value: 'vertical' },
      ],
    },
    { key: '--sheerly-scroll-button-size', label: 'Button size', type: 'text', default: 'calc(var(--sheerly-spacing) * 8)' },
    {
      key: 'data-button-visibility', label: 'Button visibility', type: 'select',
      options: [
        { label: 'Auto', value: '' },
        { label: 'Always', value: 'always' },
      ],
    },
  ],
  props: [
    { name: 'data-affordance', type: '"fade" | "none"', default: UNSET, desc: 'Overflow affordance; default (unset) generates hover-revealed scroll buttons, "fade" gradient edge fades, "none" neither.' },
    { name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', desc: 'Scroll axis; vertical swaps the chevrons for up/down.' },
    { name: 'data-button-visibility', type: '"auto" | "always"', default: '"auto"', desc: 'Chevron reveal; "auto" (default) follows the pointer — hover/focus on hover-capable devices, always-on for touch. "always" forces on everywhere.' },
  ],
  css: [
    { name: '--sheerly-scroll-button-size', type: '<length>', default: 'calc(var(--sheerly-spacing) * 8)', desc: 'CSS var: chevron size — edge placement and centering follow it; keep >= 24px for the WCAG target-size minimum.' },
    { name: '--sheerly-fade-size', type: '<length>', default: 'calc(var(--sheerly-spacing) * 10)', desc: 'CSS var: reach of each edge fade (data-affordance="fade").' },
    { name: 'scroll-snap-type', type: 'none | x proximity | x mandatory', default: NONE, desc: 'Consumer-side snapping (this file sets none); with a snap step the buttons advance item-by-item.' },
    { name: 'contain', type: 'paint', default: NONE, desc: 'On a scrolling ancestor: set contain: paint so the floating chevrons clip to the pane instead of painting over surrounding chrome. Leave the scroller room inside it.' },
  ],
  render(s) {
    const items = Array.from({ length: 10 }, (_, i) => i + 1)
    const vertical = s['data-orientation'] === 'vertical'
    const style = cssVars(
      s,
      ['--sheerly-fade-size', '--sheerly-scroll-button-size'],
      {
        '--sheerly-fade-size': 'calc(var(--sheerly-spacing) * 10)',
        '--sheerly-scroll-button-size': 'calc(var(--sheerly-spacing) * 8)',
      },
      {
        gap: 'calc(var(--sheerly-spacing) * 2)',
        width: vertical ? '10rem' : '20rem',
        ...(vertical ? { height: '12rem' } : {}),
      },
    )
    return (
      <div style={{ padding: vertical ? '3rem 0' : '0 3rem', display: 'flex', justifyContent: 'center' }}>
        <Scroller
          data-affordance={s['data-affordance'] || undefined}
          data-orientation={s['data-orientation']}
          data-button-visibility={s['data-button-visibility'] || undefined}
          style={style}
        >
          {items.map((i) => (
            <Button key={i} data-variant="outline">Item {i}</Button>
          ))}
        </Scroller>
      </div>
    )
  },
} satisfies ComponentDocs
