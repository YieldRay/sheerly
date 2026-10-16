import { type Control } from '../registry.tsx'
import { Toggle } from './Toggle.tsx'

export function ControlField({ control, value, present, onChange }: {
  control: Control
  /** Current string value (falls back to the default when absent). */
  value: string
  /** Whether the attribute is currently set (relevant for boolean controls). */
  present: boolean
  /** For booleans, receives "" (on) or null (off); otherwise the raw string. */
  onChange: (v: string | null) => void
}) {
  return (
    <div className="flex items-center justify-between border-t border-border py-3.5">
      <label className="text-sm text-muted-foreground">{control.label}</label>
      <div className="flex items-center">
        {control.type === 'select' && (
          <select
            className="sheerly-select ctl-select"
            value={value}
            onChange={(e) => onChange(e.target.value)}
          >
            <button><selectedcontent></selectedcontent></button>
            {control.options!.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        )}
        {control.type === 'text' && (
          <input
            className="h-[30px] w-[150px] rounded-lg border border-border bg-background px-2.5 text-sm text-foreground outline-none focus:border-muted-foreground"
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        )}
        {control.type === 'boolean' && (
          <Toggle on={present} onChange={(v) => onChange(v ? '' : null)} />
        )}
      </div>
    </div>
  )
}
