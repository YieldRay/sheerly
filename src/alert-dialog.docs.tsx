import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, Button } from './index'
import { UNSET, NONE, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Alert Dialog',
  description:
    'A modal confirmation that ignores Esc and outside clicks (closedby="none") — it closes only via its action/cancel buttons. Opened via the command/commandfor invoker API.',
  controls: [
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'SM', value: 'sm' },
      ],
    },
    { key: 'destructive', label: 'Destructive', type: 'boolean' },
  ],
  props: [
    { name: 'closedby', type: '"none"', default: '"none"', desc: 'Required on the dialog: blocks Esc and outside-click close.' },
    { name: 'data-size', type: '"default" | "sm"', default: '"default"', desc: 'sm stays narrow (320px) with a centered header and a two-column footer.' },
    { name: 'command', type: '"show-modal" | "close"', default: NONE, desc: 'Invoker command on the trigger and the action/cancel buttons.' },
    { name: 'commandfor', type: 'string', default: NONE, desc: 'id of the dialog the button controls.' },
    { name: 'data-variant', type: '"destructive"', default: UNSET, desc: 'On .sheerly-alert-dialog-action for destructive confirmations.' },
  ],
  render(s) {
    return (
      <>
        <Button
          data-variant={s.destructive ? 'destructive' : 'outline'}
          commandfor="$alert-dialog"
          command="show-modal"
        >
          {s.destructive ? 'Delete account' : 'Show dialog'}
        </Button>
        <AlertDialog id="$alert-dialog" data-size={s['data-size']} aria-labelledby="alert-dialog-title" aria-describedby="alert-dialog-description">
          <AlertDialogHeader>
            <AlertDialogTitle id="alert-dialog-title">Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription id="alert-dialog-description">
              This action cannot be undone. This will permanently delete your account and remove your data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel commandfor="$alert-dialog" command="close">Cancel</AlertDialogCancel>
            <AlertDialogAction
              data-variant={s.destructive ? 'destructive' : undefined}
              commandfor="$alert-dialog"
              command="close"
            >
              {s.destructive ? 'Delete' : 'Continue'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialog>
      </>
    )
  },
} satisfies ComponentDocs
