import { FieldGroup, Table, TableContainer } from '../../src/index';
import { type Component, type State } from "../registry.tsx";
import { ControlField } from "./ControlField.tsx";

/** Right panel: title, description, interactive controls, and props table. */
export function PropsPanel({
  active,
  state,
  onSetProp,
}: {
  active: Component;
  state: State;
  /** null removes the key from the URL (attribute absent). */
  onSetProp: (key: string, value: string | null) => void;
}) {
  return (
    <aside className="sheerly-scrollbar min-w-0 overflow-y-auto border-l border-border px-7 pb-10 pt-7 max-[900px]:border-l-0 max-[900px]:border-t max-[900px]:border-border max-[900px]:overflow-y-visible max-[900px]:px-5" aria-label="Component properties">
      <h1 className="mb-2.5 text-[22px] font-semibold tracking-[-0.4px]">{active.name}</h1>
      <p className="mb-6 text-sm leading-[21px] text-muted-foreground">{active.description}</p>

      <FieldGroup className="docs-controls">
        {active.controls.map((c) => (
          <ControlField
            key={c.key}
            control={c}
            value={state[c.key] ?? c.default ?? ""}
            present={c.key in state}
            onChange={(v) => onSetProp(c.key, v)}
          />
        ))}
      </FieldGroup>

      <TableContainer className="sheerly-scrollbar mt-7">
        <Table className="docs-props-table" aria-label={`${active.name} props`}>
          {active.props.length > 0 && (
            <thead>
              <tr>
                <th scope="col">Prop</th>
                <th scope="col">Type</th>
                <th scope="col">Default</th>
              </tr>
            </thead>
          )}
          <tbody>
            {active.props.map((p, i) => (
              // The same attribute can be documented on several parts → name + index
              <tr key={`${p.name}-${i}`}>
                <td>
                  <code className="mb-1 block font-mono text-[13px] text-foreground">{p.name}</code>
                  <span className="text-xs leading-[17px] text-muted-foreground">{p.desc}</span>
                </td>
                <td className="font-mono text-muted-foreground">{p.type}</td>
                <td>
                  <code className="font-mono text-xs text-muted-foreground">{p.default}</code>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </TableContainer>
    </aside>
  );
}
