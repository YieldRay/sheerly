import { Label, Radio, RadioGroup } from './index'
import { UNSET, NONE, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Radio',
  description: 'A group of mutually-exclusive radio buttons.',
  controls: [
    {
      key: 'value', label: 'Selected', type: 'select', default: 'free',
      options: [
        { label: 'Free', value: 'free' },
        { label: 'Pro', value: 'pro' },
        { label: 'Enterprise', value: 'ent' },
      ],
    },
    { key: 'disabled', label: 'Disable last', type: 'boolean' },
  ],
  props: [
    { name: 'name', type: 'string', default: UNSET, desc: 'Shared name groups the radios.' },
    { name: 'checked', type: 'boolean', default: NONE, desc: 'Selected option.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables an option.' },
  ],
  render(s) {
    const selected = s.value || 'free'
    const opts: [string, string][] = [['free', 'Free'], ['pro', 'Pro'], ['ent', 'Enterprise']]
    return (
      <RadioGroup>
        {opts.map(([id, txt]) => (
          <div className="flex items-center gap-2" key={id}>
            <Radio
              name="plan"
              id={id}
              value={id}
              checked={selected === id}
              onChange={() => { s.value = id }}
              disabled={id === 'ent' && s.disabled}
            />
            <Label htmlFor={id}>{txt}</Label>
          </div>
        ))}
      </RadioGroup>
    )
  },
} satisfies ComponentDocs
