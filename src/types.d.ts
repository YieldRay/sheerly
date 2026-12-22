import 'react'
import 'react/jsx-runtime'

/**
 * Modern HTML attributes that React's built-in JSX types do not declare yet:
 *   - <selectedcontent> (customizable <select> API)
 *   - interestfor (invoker for tooltips/popovers)
 *   - command/commandfor (Invoker Commands API) on buttons
 *   - focusgroup (arrow-key roving focus)
 * React 19.3 already types `popover` (including "hint") and `<dialog closedby>`;
 * the declarations below keep older React type versions covered too.
 */
export {}

declare module 'react' {
  interface HTMLAttributes<T> {
    interestfor?: string
    popover?: '' | 'auto' | 'manual' | 'hint'
    // Focusgroup API (arrow-key roving focus).
    focusgroup?: string
    focusgroupstart?: string
  }
  // Invoker Commands API (command/commandfor) used by dialog, sheet, popover.
  interface ButtonHTMLAttributes<T> {
    command?: string
    commandfor?: string
  }
  // <dialog closedby> (light-dismiss).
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
