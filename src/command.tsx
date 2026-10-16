import type { DialogHTMLAttributes, ElementType, InputHTMLAttributes } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

/**
 * The command palette panel.
 *
 * @example
 * <Command>
 *   <CommandInput placeholder="Type a command or search…" />
 *   <CommandList>
 *     <CommandEmpty>No results found.</CommandEmpty>
 *     <CommandGroup>
 *       <CommandGroupHeading>Suggestions</CommandGroupHeading>
 *       <CommandItem>Calendar</CommandItem>
 *     </CommandGroup>
 *   </CommandList>
 * </Command>
 */
export type CommandProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function Command<T extends ElementType = 'div'>({ as, className, ...props }: CommandProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-command', className)} {...props} />
}

/**
 * The search field — a wrapper div (carrying the embedded search glyph) with
 * the <input> inside. Pass an <svg> child to replace the glyph.
 */
export interface CommandInputProps extends InputHTMLAttributes<HTMLInputElement> {}

export function CommandInput({ className, children, ...props }: CommandInputProps) {
  return (
    <div className="sheerly-command-input-wrapper">
      {children}
      <input className={cn('sheerly-command-input', className)} {...props} />
    </div>
  )
}

/** Scrollable region holding the groups and items. */
export type CommandListProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function CommandList<T extends ElementType = 'div'>({ as, className, ...props }: CommandListProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-command-list', className)} {...props} />
}

/** No-results message; toggle `hidden` from your filter. */
export type CommandEmptyProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function CommandEmpty<T extends ElementType = 'div'>({ as, className, ...props }: CommandEmptyProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-command-empty', className)} {...props} />
}

/** A group of items under a heading; hides itself when all its items are hidden. */
export type CommandGroupProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function CommandGroup<T extends ElementType = 'div'>({ as, className, ...props }: CommandGroupProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-command-group', className)} {...props} />
}

/** A group's heading; first child of the group. */
export type CommandGroupHeadingProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function CommandGroupHeading<T extends ElementType = 'div'>({ as, className, ...props }: CommandGroupHeadingProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-command-group-heading', className)} {...props} />
}

/** A selectable row. */
export type CommandItemProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  {
    'data-selected'?: boolean
    'data-checked'?: boolean
    'data-disabled'?: boolean
  }
>

export function CommandItem<T extends ElementType = 'div'>({ as, className, ...props }: CommandItemProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-command-item', className)} {...props} />
}

/** A trailing keyboard-shortcut hint inside an item. */
export type CommandShortcutProps<T extends ElementType = 'span'> = PolymorphicProps<T>

export function CommandShortcut<T extends ElementType = 'span'>({ as, className, ...props }: CommandShortcutProps<T>) {
  const Tag = as ?? 'span'
  return <Tag className={cn('sheerly-command-shortcut', className)} {...props} />
}

/** A horizontal divider between groups. */
export type CommandSeparatorProps<T extends ElementType = 'div'> = PolymorphicProps<T>

export function CommandSeparator<T extends ElementType = 'div'>({ as, className, ...props }: CommandSeparatorProps<T>) {
  const Tag = as ?? 'div'
  return <Tag role="separator" className={cn('sheerly-command-separator', className)} {...props} />
}

/**
 * The palette in a modal — a native <dialog> carrying the surface (ring +
 * backdrop); the <Command> inside fills it. Open via an invoker button
 * (command="show-modal") or .showModal(). Give it an accessible name
 * (aria-label) and closedby="any" for Esc/backdrop-click dismissal.
 *
 * @example
 * <Button commandfor="cmd" command="show-modal">Open palette</Button>
 * <CommandDialog id="cmd" closedby="any" aria-label="Command palette">
 *   <Command>
 *     <CommandInput placeholder="Type a command or search…" />
 *     <CommandList>…</CommandList>
 *   </Command>
 * </CommandDialog>
 */
export type CommandDialogProps = DialogHTMLAttributes<HTMLDialogElement>

export function CommandDialog({ className, ...props }: CommandDialogProps) {
  return <dialog className={cn('sheerly-command-dialog', className)} {...props} />
}
