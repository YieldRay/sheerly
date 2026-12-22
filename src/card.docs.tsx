import { Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './index'
import { UNSET, NONE, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Card',
  description: 'A content container with header, content and footer regions.',
  controls: [
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'SM', value: 'sm' },
      ],
    },
  ],
  props: [
    { name: 'data-size', type: '"default" | "sm"', default: '"default"', desc: 'sm is a tighter card (spacing + title font shrink).' },
    { name: 'data-border', type: 'boolean', default: NONE, desc: 'On .sheerly-card-header: bottom divider + matching padding.' },
    { name: 'data-direction', type: '"column"', default: UNSET, desc: 'On .sheerly-card-footer: stacks children vertically at full width.' },
  ],
  render(s) {
    return (
      <Card className="w-85" data-size={s['data-size']}>
        <CardHeader data-border>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>You have 3 unread messages.</CardDescription>
          <CardAction>
            <Button data-variant="outline" data-size="sm">Manage</Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="text-sm">Manage how you receive updates.</p>
        </CardContent>
        <CardFooter>
          <Button>Save</Button>
          <Button data-variant="outline">Cancel</Button>
        </CardFooter>
      </Card>
    )
  },
} satisfies ComponentDocs
