/**
 * Join class names, skipping falsy values. No dependency, no hooks.
 * Lets a consumer's `className` extend (not replace) a component's base class.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}
