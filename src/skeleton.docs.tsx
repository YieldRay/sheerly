import { Skeleton } from './index'
import type { ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Skeleton',
  description: 'A pulsing placeholder for loading content.',
  controls: [],
  props: [],
  css: [
    { name: 'width', type: '<length>', default: 'auto', desc: 'Size the placeholder inline (it has no intrinsic size).' },
    { name: 'height', type: '<length>', default: 'auto', desc: 'Size the placeholder inline (it has no intrinsic size).' },
    { name: 'border-radius', type: '<length>', default: 'var(--sheerly-radius-sm)', desc: 'Corner radius; use half the size for a circle.' },
  ],
  render() {
    return (
      <div className="flex items-center gap-4">
        <Skeleton className="h-10 w-10 rounded-full" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-[14px] w-[200px]" />
          <Skeleton className="h-[14px] w-[140px]" />
        </div>
      </div>
    )
  },
} satisfies ComponentDocs
