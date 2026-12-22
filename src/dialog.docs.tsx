import { Button, Dialog, DialogBody, DialogClose, DialogDescription, DialogFooter, DialogHeader, DialogTitle, Input, Label } from './index'
import { UNSET, NONE, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Dialog',
  description: 'A modal dialog built on the native dialog element. Opened via the command/commandfor invoker API.',
  controls: [
    { key: 'destructive', label: 'Destructive', type: 'boolean' },
  ],
  props: [
    { name: 'command', type: '"show-modal" | "close"', default: NONE, desc: 'Invoker command on the trigger/close button.' },
    { name: 'commandfor', type: 'string', default: NONE, desc: 'id of the dialog the button controls.' },
    { name: 'closedby', type: '"any" | "closerequest" | "none"', default: '"any"', desc: 'Native light-dismiss policy: any (Esc + backdrop), closerequest (Esc only), none.' },
    { name: 'data-direction', type: '"column"', default: UNSET, desc: 'On .sheerly-dialog-footer: stacks footer actions vertically at full width.' },
  ],
  render(s) {
    return (
      <>
        <Button commandfor="$dialog" command="show-modal">Edit Profile</Button>
        <Dialog id="$dialog" closedby="any" aria-labelledby="dialog-title" aria-describedby="dialog-description">
          <DialogClose commandfor="$dialog" command="close" aria-label="Close" />
          <DialogHeader>
            <DialogTitle id="dialog-title">Edit Profile</DialogTitle>
            <DialogDescription id="dialog-description">Make changes here. Click save when you're done.</DialogDescription>
          </DialogHeader>
          <DialogBody>
            <form className="flex flex-col gap-4">
              <div className="grid gap-2">
                <Label htmlFor="dialog-name">Name</Label>
                <Input id="dialog-name" type="text" defaultValue="Pedro Duarte" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="dialog-username">Username</Label>
                <Input id="dialog-username" type="text" defaultValue="@peduarte" />
              </div>
            </form>
          </DialogBody>
          <DialogFooter>
            <Button data-variant="outline" commandfor="$dialog" command="close">Cancel</Button>
            <Button data-variant={s.destructive ? 'destructive' : undefined} commandfor="$dialog" command="close">Confirm</Button>
          </DialogFooter>
        </Dialog>
      </>
    )
  },
} satisfies ComponentDocs
