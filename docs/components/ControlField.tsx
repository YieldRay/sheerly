import { useId } from 'react'
import { Field, FieldLabel, Input, Select, Switch } from '../../src/index'
import { type Control } from '../../src/utils/docs-kit.ts'

export function ControlField({ control, value, present, onChange }: {
  control: Control
  /** Current string value (falls back to the default when absent). */
  value: string
  /** Whether the attribute is currently set (relevant for boolean controls). */
  present: boolean
  /** For booleans, receives "" (on) or null (off); otherwise the raw string. */
  onChange: (v: string | null) => void
}) {
  const id = useId()
  return (
    <Field data-orientation="horizontal" className="border-t border-border">
      <FieldLabel htmlFor={id}>{control.label}</FieldLabel>
      {control.type === 'select' && (
        <Select
          id={id}
          className="ctl-select"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          {control.options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </Select>
      )}
      {control.type === 'text' && (
        <Input
          id={id}
          className="docs-control"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {control.type === 'boolean' && (
        <Switch
          id={id}
          checked={present}
          onChange={(e) => onChange(e.target.checked ? '' : null)}
        />
      )}
    </Field>
  )
}
