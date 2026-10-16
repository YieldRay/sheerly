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
    <aside className="min-w-0 overflow-y-auto border-l border-border px-7 pb-10 pt-7 max-[900px]:border-l-0 max-[900px]:border-t max-[900px]:border-border max-[900px]:overflow-y-visible max-[900px]:px-5">
      <h1 className="mb-2.5 text-[22px] font-semibold tracking-[-0.4px]">{active.name}</h1>
      <p className="mb-6 text-sm leading-[21px] text-muted-foreground">{active.description}</p>

      <div className="flex flex-col">
        {active.controls.map((c) => (
          <ControlField
            key={c.key}
            control={c}
            value={state[c.key] ?? c.default ?? ""}
            present={c.key in state}
            onChange={(v) => onSetProp(c.key, v)}
          />
        ))}
      </div>

      <table className="mt-7 w-full border-collapse text-[13px]">
        {active.props.length > 0 && (
          <thead>
            <tr>
              <th className="border-b border-border pb-2.5 text-left font-normal text-muted-foreground/60">Prop</th>
              <th className="border-b border-border pb-2.5 text-left font-normal text-muted-foreground/60">Type</th>
              <th className="border-b border-border pb-2.5 text-left font-normal text-muted-foreground/60">Default</th>
            </tr>
          </thead>
        )}
        <tbody>
          {active.props.map((p, i) => (
            // The same attribute can be documented on several parts → name + index
            <tr key={`${p.name}-${i}`} className="border-b border-border">
              <td className="py-3 pr-4 align-top">
                <code className="mb-1 block font-mono text-[13px] text-foreground">{p.name}</code>
                <span className="text-xs leading-[17px] text-muted-foreground">{p.desc}</span>
              </td>
              <td className="py-3 pr-2 align-top font-mono text-muted-foreground">{p.type}</td>
              <td className="whitespace-nowrap py-3 pr-2 align-top">
                <code className="font-mono text-xs text-muted-foreground">{p.default}</code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </aside>
  );
}
