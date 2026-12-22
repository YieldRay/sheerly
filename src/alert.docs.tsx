import { Alert, AlertAction, AlertDescription, AlertIcon, AlertTitle, Button } from './index'
import type { ComponentDocs } from './utils/docs-kit'
import { InboxIcon } from './utils/docs-icons'

export default {
  name: 'Alert',
  description:
    'A callout for user attention. The leading icon is embedded in CSS and swaps per variant; a custom icon child replaces it.',
  controls: [
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Info', value: 'info' },
        { label: 'Success', value: 'success' },
        { label: 'Warning', value: 'warning' },
        { label: 'Destructive', value: 'destructive' },
      ],
    },
    { key: 'icon', label: 'Custom icon', type: 'boolean' },
  ],
  props: [
    { name: 'data-variant', type: '"default" | "info" | "success" | "warning" | "destructive"', default: '"default"', desc: 'Color variant; also swaps the embedded icon.' },
  ],
  render(s) {
    return (
      <Alert data-variant={s['data-variant']}>
        {s.icon && <AlertIcon as={InboxIcon} />}
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>Style native HTML with Sheerly component classes.</AlertDescription>
        <AlertAction>
          <Button data-variant="outline" data-size="sm">Undo</Button>
        </AlertAction>
      </Alert>
    )
  },
} satisfies ComponentDocs
