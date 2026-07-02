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
    <div className="flex items-center justify-between border-t border-docs-border py-3.5">
      <label className="text-sm text-docs-muted">{control.label}</label>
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
            className="h-[30px] w-[150px] rounded-lg border border-docs-border bg-docs-bg px-2.5 text-right text-sm text-docs-fg outline-none focus:border-docs-muted"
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
