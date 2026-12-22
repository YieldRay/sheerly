import { Button, Input, Label, Sheet, SheetBody, SheetClose, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from './index'
import { NONE, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Sheet',
  description: 'A native dialog that slides in from an edge of the screen. Opened via the command/commandfor invoker API.',
  controls: [
    {
      key: 'data-side', label: 'Side', type: 'select', default: 'right',
      options: [
        { label: 'Right', value: 'right' },
        { label: 'Left', value: 'left' },
        { label: 'Top', value: 'top' },
        { label: 'Bottom', value: 'bottom' },
      ],
    },
  ],
  props: [
    { name: 'data-side', type: '"right" | "left" | "top" | "bottom"', default: '"right"', desc: 'Edge the sheet slides in from.' },
    { name: 'command', type: '"show-modal" | "close"', default: NONE, desc: 'Invoker command on the trigger/close button.' },
    { name: 'commandfor', type: 'string', default: NONE, desc: 'id of the dialog the button controls.' },
  ],
  render(s) {
    return (
      <>
        <Button data-variant="outline" commandfor="$sheet" command="show-modal">Open</Button>
        <Sheet id="$sheet" data-side={s['data-side']} closedby="any" aria-labelledby="sheet-title" aria-describedby="sheet-description">
          <SheetClose commandfor="$sheet" command="close" aria-label="Close" />
          <SheetHeader>
            <SheetTitle id="sheet-title">Edit profile</SheetTitle>
            <SheetDescription id="sheet-description">Make changes to your profile here. Click save when you're done.</SheetDescription>
          </SheetHeader>
          <SheetBody>
            <div className="grid gap-6">
              <div className="grid gap-3">
                <Label htmlFor="sheet-name">Name</Label>
                <Input id="sheet-name" type="text" defaultValue="Pedro Duarte" />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="sheet-username">Username</Label>
                <Input id="sheet-username" type="text" defaultValue="@peduarte" />
              </div>
            </div>
          </SheetBody>
          <SheetFooter>
            <Button>Save changes</Button>
            <Button data-variant="outline" commandfor="$sheet" command="close">Close</Button>
          </SheetFooter>
        </Sheet>
      </>
    )
  },
} satisfies ComponentDocs
