/// <reference types="vite/client" />

import 'react'

// Sheerly leans on cutting-edge HTML that React's types don't cover yet:
//   - <selectedcontent> (customizable <select> API)
//   - interestfor (invoker for tooltips/popovers)
//   - popover="hint" (React types allow the popover attr but not "hint")
//   - command/commandfor (Invoker Commands API) on buttons
//   - <dialog closedby> (light-dismiss)
//   - focusgroup (arrow-key roving focus)
// This single declaration file is shared by both the library wrappers (src/)
// and the docs explorer (docs/) — both are compiled by tsconfig.app.json.
declare module 'react' {
  interface HTMLAttributes<T> {
    interestfor?: string
    popover?: '' | 'auto' | 'manual' | 'hint'
    // Focusgroup API (arrow-key roving focus) — not yet in React's types.
    focusgroup?: string
  }
  // Invoker Commands API (command/commandfor) used by dialog, sheet, popover.
  interface ButtonHTMLAttributes<T> {
    command?: string
    commandfor?: string
  }
  // <dialog closedby> (light-dismiss) — not yet in React's types.
  interface DialogHTMLAttributes<T> {
    closedby?: 'any' | 'closerequest' | 'none'
  }
}

declare module 'react/jsx-runtime' {
  namespace JSX {
    interface IntrinsicElements {
      // <selectedcontent> from the customizable <select> API.
      selectedcontent: React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      >
    }
  }
}
