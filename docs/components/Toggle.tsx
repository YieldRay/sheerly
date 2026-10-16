/**
 * A small on/off switch, built on a real <label> wrapping a hidden checkbox —
 * keyboard-focusable and clickable anywhere on the switch, matching the
 * library's own Toggle pattern. `peer-checked` drives the track color and
 * thumb slide. Pass `id` and pair with a `<label htmlFor={id}>` to make the
 * adjacent row text toggle it too.
 */
export function Toggle({
  on,
  onChange,
  id,
}: {
  on: boolean
  onChange: (v: boolean) => void
  id?: string
}) {
  return (
    <label className="relative inline-flex h-5 w-[34px] shrink-0 cursor-pointer">
      <input
        id={id}
        type="checkbox"
        className="peer sr-only"
        checked={on}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span
        aria-hidden
        className="absolute inset-0 rounded-full bg-border transition-colors duration-150 peer-checked:bg-foreground"
      />
      <span
        aria-hidden
        className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-background transition-transform duration-150 peer-checked:translate-x-[14px]"
      />
    </label>
  )
}
