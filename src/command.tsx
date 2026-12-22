import type { DialogHTMLAttributes, ElementType, InputHTMLAttributes } from 'react'
import { cn } from './utils/cn'
import type { PolymorphicProps } from './utils/polymorphic'

export type CommandProps<T extends ElementType = 'div'> = PolymorphicProps<T>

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
export function Command<T extends ElementType = 'div'>({ as, className, ...props }: CommandProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-command', className)} {...props} />
}

export interface CommandInputProps extends InputHTMLAttributes<HTMLInputElement> {}

/**
 * The search field — a wrapper div (carrying the embedded search glyph) with
 * the <input> inside. Pass an <svg> child to replace the glyph.
 */
export function CommandInput({ className, children, ...props }: CommandInputProps) {
  return (
    <div className="sheerly-command-input-wrapper">
      {children}
      <input className={cn('sheerly-command-input', className)} {...props} />
    </div>
  )
}

export type CommandListProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/** Scrollable region holding the groups and items. */
export function CommandList<T extends ElementType = 'div'>({ as, className, ...props }: CommandListProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-command-list', className)} {...props} />
}

export type CommandEmptyProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/** No-results message; toggle `hidden` from your filter. */
export function CommandEmpty<T extends ElementType = 'div'>({ as, className, ...props }: CommandEmptyProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-command-empty', className)} {...props} />
}

export type CommandGroupProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/** A group of items under a heading; hides itself when all its items are hidden. */
export function CommandGroup<T extends ElementType = 'div'>({ as, className, ...props }: CommandGroupProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-command-group', className)} {...props} />
}

export type CommandGroupHeadingProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/** A group's heading; first child of the group. */
export function CommandGroupHeading<T extends ElementType = 'div'>({ as, className, ...props }: CommandGroupHeadingProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-command-group-heading', className)} {...props} />
}

export type CommandItemProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  {
    'data-selected'?: boolean
    'data-checked'?: boolean
    'data-disabled'?: boolean
  }
>

/** A selectable row. */
export function CommandItem<T extends ElementType = 'div'>({ as, className, ...props }: CommandItemProps<T>) {
  const Tag = as ?? 'div'
  return <Tag className={cn('sheerly-command-item', className)} {...props} />
}

export type CommandShortcutProps<T extends ElementType = 'span'> = PolymorphicProps<T>

/** A trailing keyboard-shortcut hint inside an item. */
export function CommandShortcut<T extends ElementType = 'span'>({ as, className, ...props }: CommandShortcutProps<T>) {
  const Tag = as ?? 'span'
  return <Tag className={cn('sheerly-command-shortcut', className)} {...props} />
}

export type CommandSeparatorProps<T extends ElementType = 'div'> = PolymorphicProps<T>

/** A horizontal divider between groups. */
export function CommandSeparator<T extends ElementType = 'div'>({ as, className, ...props }: CommandSeparatorProps<T>) {
  const Tag = as ?? 'div'
  return <Tag role="separator" className={cn('sheerly-command-separator', className)} {...props} />
}

export type CommandDialogProps = DialogHTMLAttributes<HTMLDialogElement>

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
export function CommandDialog({ className, ...props }: CommandDialogProps) {
  return <dialog className={cn('sheerly-command-dialog', className)} {...props} />
}
