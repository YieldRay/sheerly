import 'react'
import 'react/jsx-runtime'

/**
 * Sheerly leans on modern HTML that React's types don't cover yet:
 * 
//   - <selectedcontent> (customizable <select> API)
//   - interestfor (invoker for tooltips/popovers)
//   - popover="hint" (React types allow the popover attr but not "hint")
//   - command/commandfor (Invoker Commands API) on buttons
//   - <dialog closedby> (light-dismiss)
//   - focusgroup (arrow-key roving focus)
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
