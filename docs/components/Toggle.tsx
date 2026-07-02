/** A small on/off switch. `data-on` drives the track color and thumb slide. */
export function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      className="relative h-5 w-[34px] shrink-0 cursor-pointer rounded-full border-0 bg-docs-border transition-colors duration-150 data-[on=true]:bg-docs-fg"
      data-on={on ? 'true' : 'false'}
      onClick={() => onChange(!on)}
    >
      <span
        className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-docs-bg transition-transform duration-150 data-[on=true]:translate-x-[14px]"
        data-on={on ? 'true' : 'false'}
      />
    </button>
  )
}
