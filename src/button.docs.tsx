import { Button } from './index'
import { UNSET, NONE, type ComponentDocs } from './utils/docs-kit'
import { PlusIcon } from './utils/docs-icons'

export default {
  name: 'Button',
  description:
    'A primary action — link or button — in ten variants, eight sizes, with an optional icon.',
  controls: [
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'primary',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Primary', value: 'primary' },
        { label: 'Secondary', value: 'secondary' },
        { label: 'Tertiary', value: 'tertiary' },
        { label: 'Muted', value: 'muted' },
        { label: 'Ghost', value: 'ghost' },
        { label: 'Outline', value: 'outline' },
        { label: 'Destructive', value: 'destructive' },
        { label: 'Error', value: 'error' },
        { label: 'Link', value: 'link' },
      ],
    },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'XS', value: 'xs' },
        { label: 'SM', value: 'sm' },
        { label: 'Default', value: 'default' },
        { label: 'LG', value: 'lg' },
        { label: 'Icon', value: 'icon' },
        { label: 'Icon XS', value: 'icon-xs' },
        { label: 'Icon SM', value: 'icon-sm' },
        { label: 'Icon LG', value: 'icon-lg' },
      ],
    },
    {
      key: 'data-rounded', label: 'Shape', type: 'select',
      options: [
        { label: 'Square', value: '' },
        { label: 'Rounded', value: 'full' },
      ],
    },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'data-variant', type: '"default" | "primary" | "secondary" | "tertiary" | "muted" | "ghost" | "outline" | "destructive" | "error" | "link"', default: '"primary"', desc: 'Visual style; default is an alias of primary, error of destructive.' },
    { name: 'data-size', type: '"xs" | "sm" | "default" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"', default: '"default"', desc: 'xs (24px), sm (28px), default (32px), lg (36px); icon sizes are square.' },
    { name: 'data-rounded', type: '"full"', default: UNSET, desc: 'Pill shape.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the element.' },
    { name: 'aria-expanded', type: '"true"', default: UNSET, desc: 'Pressed look on outline/secondary/ghost while its popup is open.' },
    { name: 'aria-invalid', type: '"true"', default: UNSET, desc: 'Destructive border + ring.' },
  ],
  render(s) {
    return (
      <Button
        data-variant={s['data-variant']}
        data-size={s['data-size']}
        data-rounded={s['data-rounded']}
        disabled={s.disabled}
      >
        <PlusIcon data-icon="inline-start" />
        Button
      </Button>
    )
  },
} satisfies ComponentDocs
