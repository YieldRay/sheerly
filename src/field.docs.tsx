import { Checkbox, Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSeparator, FieldSet, FieldTitle, Input, Radio, RadioGroup } from './index'
import { UNSET, ariaInvalidControl, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Field',
  description:
    'A composable form field: label, control, description, and error text — vertical, horizontal, or responsive.',
  controls: [
    {
      key: 'data-orientation', label: 'Orientation', type: 'select',
      options: [
        { label: 'Vertical', value: '' },
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Responsive', value: 'responsive' },
      ],
    },
    ariaInvalidControl,
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'data-orientation', type: '"horizontal" | "responsive"', default: UNSET, desc: 'On .sheerly-field. Vertical is the default; responsive turns horizontal once the field group is ≥ 28rem wide.' },
    { name: 'data-invalid', type: '"true"', default: UNSET, desc: 'On .sheerly-field: tints the label destructive.' },
    { name: 'data-disabled', type: '"true"', default: UNSET, desc: 'On .sheerly-field: mutes the label and title.' },
    { name: 'aria-invalid', type: '"true" | "false"', default: UNSET, desc: 'On the control: error ring; also tints the field label.' },
    { name: 'role', type: '"group" | "alert"', default: UNSET, desc: '"group" on .sheerly-field, "alert" on .sheerly-field-error; the React wrappers set both for you.' },
    { name: 'data-variant', type: '"label"', default: UNSET, desc: 'On .sheerly-field-legend: shrinks the legend to label size.' },
  ],
  render(s) {
    const invalid = s['aria-invalid'] === 'true'
    // Horizontal and responsive share the content-column structure
    const sideBySide = s['data-orientation'] === 'horizontal' || s['data-orientation'] === 'responsive'
    // Responsive flips at a 28rem container — give it the full canvas width
    const responsive = s['data-orientation'] === 'responsive'
    const control = (
      <Input
        id="field-demo"
        type="email"
        placeholder="m@example.com"
        aria-invalid={s['aria-invalid']}
        disabled={s.disabled}
      />
    )
    return (
      <FieldGroup className={responsive ? 'w-full' : 'w-70'}>
        <Field
          data-orientation={s['data-orientation']}
          data-invalid={invalid ? 'true' : undefined}
        >
          {sideBySide ? (
            <>
              <FieldContent>
                <FieldLabel htmlFor="field-demo">Email</FieldLabel>
                <FieldDescription>We’ll never share your email.</FieldDescription>
              </FieldContent>
              {control}
            </>
          ) : (
            <>
              <FieldLabel htmlFor="field-demo">Email</FieldLabel>
              {control}
              <FieldDescription>We’ll never share your email.</FieldDescription>
            </>
          )}
          {invalid && <FieldError>Enter a valid email address.</FieldError>}
        </Field>
        <FieldSeparator>Notifications</FieldSeparator>
        <FieldSet>
          <FieldLegend data-variant="label">Email preferences</FieldLegend>
          <Field data-orientation="horizontal">
            <Checkbox id="field-demo-updates" defaultChecked />
            <FieldContent>
              <FieldLabel htmlFor="field-demo-updates">Product updates</FieldLabel>
              <FieldDescription>New features and fixes.</FieldDescription>
            </FieldContent>
          </Field>
          <Field>
            <FieldTitle>Digest frequency</FieldTitle>
            <RadioGroup>
              <label className="flex items-center gap-2 text-sm">
                <Radio name="field-demo-digest" defaultChecked />Daily
              </label>
              <label className="flex items-center gap-2 text-sm">
                <Radio name="field-demo-digest" />Weekly
              </label>
            </RadioGroup>
          </Field>
        </FieldSet>
      </FieldGroup>
    )
  },
} satisfies ComponentDocs
