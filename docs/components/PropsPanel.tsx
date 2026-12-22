import { FieldGroup, Table, TableContainer } from '../../src/index'
import {
  type Component,
  type CssRow,
  type PropRow,
  type State,
} from '../../src/utils/docs-kit.ts'
import { ControlField } from './ControlField.tsx'

function DocTable({
  label,
  firstColumn,
  rows,
}: {
  label: string
  firstColumn: string
  rows: readonly (PropRow | CssRow)[]
}) {
  return (
    <TableContainer
      tabIndex={0}
      role="region"
      aria-label={label}
      className="sheerly-scrollbar relative"
    >
      <Table className="docs-props-table">
        <caption className="sr-only">{label}</caption>
        {rows.length > 0 && (
          <thead>
            <tr>
              <th scope="col">{firstColumn}</th>
              <th scope="col">Type</th>
              <th scope="col">Default</th>
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((row, i) => (
            // Parts can share an attribute name.
            <tr key={`${row.name}-${i}`}>
              <td>
                <code className="mb-1 block font-mono text-[13px] text-foreground">{row.name}</code>
                <span className="text-xs leading-[17px] text-muted-foreground">{row.desc}</span>
              </td>
              <td className="font-mono text-muted-foreground">{row.type}</td>
              <td>
                <code className="font-mono text-xs text-muted-foreground">{row.default}</code>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  )
}

export function PropsPanel({
  active,
  state,
  onSetProp,
}: {
  active: Component
  state: State
  /** null removes the key from the URL (attribute absent). */
  onSetProp: (key: string, value: string | null) => void
}) {
  const css = active.css ?? []
  return (
    <aside className="sheerly-scrollbar min-w-0 overflow-y-auto border-l border-border px-7 pb-10 pt-7 max-[900px]:border-l-0 max-[900px]:border-t max-[900px]:border-border max-[900px]:overflow-y-visible max-[900px]:px-5" aria-label="Component properties">
      <h1 className="mb-2.5 text-[22px] font-semibold tracking-[-0.4px]">{active.name}</h1>
      <p className="mb-6 text-sm leading-[21px] text-muted-foreground">{active.description}</p>

      <FieldGroup className="docs-controls">
        {active.controls.map((c) => (
          <ControlField
            key={c.key}
            control={c}
            value={state[c.key] ?? ''}
            present={c.key in state}
            onChange={(v) => onSetProp(c.key, v)}
          />
        ))}
      </FieldGroup>

      {active.props.length > 0 && (
        <section aria-labelledby="docs-properties-title" className="mt-7">
          <h2 id="docs-properties-title" className="mb-2 text-[15px] font-medium">Properties</h2>
          <DocTable label={`${active.name} properties`} firstColumn="Prop" rows={active.props} />
        </section>
      )}

      {css.length > 0 && (
        <section aria-labelledby="docs-css-title" className="mt-7">
          <h2 id="docs-css-title" className="mb-2 text-[15px] font-medium">CSS</h2>
          <DocTable label={`${active.name} CSS`} firstColumn="Property" rows={css} />
        </section>
      )}
    </aside>
  )
}
