/// <reference types="vite/client" />

import 'react'

// Sheerly leans on cutting-edge HTML that React's types don't cover yet:
//   - <selectedcontent> (customizable <select> API)
//   - interestfor (invoker for tooltips/popovers)
//   - popover="hint" (React types allow the popover attr but not "hint")
declare module 'react' {
  interface HTMLAttributes<T> {
    interestfor?: string
    popover?: '' | 'auto' | 'manual' | 'hint'
  }
}

declare module 'react/jsx-runtime' {
  namespace JSX {
    interface IntrinsicElements {
      selectedcontent: React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      >
    }
  }
}
