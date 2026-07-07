import 'react'

// Sheerly targets cutting-edge HTML that React's types don't cover yet.
// These augmentations mirror the ones the docs use (docs/vite.d.ts) so the
// wrappers type-check against real browser features.
declare module 'react' {
  interface HTMLAttributes<T> {
    // Invoker attribute for tooltips (interestfor="id").
    interestfor?: string
    // React types allow the popover attr but not the "hint" value.
    popover?: '' | 'auto' | 'manual' | 'hint'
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
