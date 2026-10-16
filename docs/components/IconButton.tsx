import type { ButtonHTMLAttributes, ReactNode } from 'react'

/** A borderless square icon button used throughout the docs chrome. */
export function IconButton({
  children,
  onClick,
  label,
  className = 'inline-flex',
  ...props
}: {
  children: ReactNode
  onClick?: () => void
  label: string
  /**
   * Controls the button's `display` (and any responsive visibility). Defaults
   * to `inline-flex`. Pass e.g. `hidden max-[900px]:inline-flex` to make it
   * compact-only — this must fully own `display` so there's exactly one
   * `display` utility on the element (Tailwind resolves conflicts by source
   * order, not class order, so a base `inline-flex` would fight `hidden`).
   */
  className?: string
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'onClick' | 'aria-label'>) {
  return (
    <button
      type="button"
      className={`${className} h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent text-muted-foreground transition-colors duration-100 hover:bg-accent hover:text-foreground`}
      onClick={onClick}
      aria-label={label}
      {...props}
    >
      {children}
    </button>
  )
}
