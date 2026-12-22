import { Carousel, CarouselItem } from './index'
import { NONE, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Carousel',
  description: 'A pure-CSS carousel (no JS) built on scroll-snap + ::scroll-button() + ::scroll-marker, per the MDN CSS Carousels guide. Composes the Scroller; one slide per page; prev/next buttons and dot markers are browser-generated.',
  controls: [
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical', value: 'vertical' },
      ],
    },
    {
      key: 'data-align', label: 'Align', type: 'select', default: 'center',
      options: [
        { label: 'Start', value: 'start' },
        { label: 'Center', value: 'center' },
        { label: 'End', value: 'end' },
      ],
    },
  ],
  props: [
    { name: 'data-name', type: 'string', default: NONE, desc: 'On each item — accessible name for its generated scroll marker.' },
    { name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', desc: 'Scroll axis; vertical moves buttons above/below and markers to the side.' },
    { name: 'data-align', type: '"start" | "center" | "end"', default: '"center"', desc: 'Snap alignment of the slides.' },
  ],
  css: [
    { name: 'width', type: '<length> | <percentage>', default: '100%', desc: 'On .sheerly-carousel-item: slide width (100% = one per page; 50% = two, etc.).' },
  ],
  render(s) {
    const items = [1, 2, 3, 4, 5]
    const vertical = s['data-orientation'] === 'vertical'
    // .sheerly-carousel-item defaults to width:100% (one per page); the author
    // still sizes the height/aspect-ratio.
    const itemStyle: React.CSSProperties = {
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      aspectRatio: '1', border: '1px solid var(--sheerly-border)',
      borderRadius: 'var(--sheerly-radius-xl)', fontSize: '2.25rem', fontWeight: 600,
    }
    return (
      <div style={vertical ? { padding: '3rem 0' } : { padding: '0 3rem' }}>
        <Carousel
          as="ul"
          data-orientation={s['data-orientation']}
          data-align={s['data-align']}
          style={{ width: '20rem', ...(vertical ? { height: '20rem' } : {}) } as React.CSSProperties}
        >
          {items.map((i) => (
            <CarouselItem as="li" key={i} data-name={`Slide ${i}`} style={itemStyle}>{i}</CarouselItem>
          ))}
        </Carousel>
      </div>
    )
  },
} satisfies ComponentDocs
