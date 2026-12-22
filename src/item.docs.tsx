import { Avatar, AvatarFallback, AvatarImage, Badge, Button, Item, ItemActions, ItemContent, ItemDescription, ItemFooter, ItemGroup, ItemHeader, ItemMedia, ItemSeparator, ItemTitle } from './index'
import type { ComponentDocs } from './utils/docs-kit'
import { InboxIcon, ChevronRightIcon } from './utils/docs-icons'

export default {
  name: 'Item',
  description: 'A versatile row for media, title, description and actions, groupable into lists.',
  controls: [
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'outline',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Outline', value: 'outline' },
        { label: 'Muted', value: 'muted' },
      ],
    },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'SM', value: 'sm' },
        { label: 'XS', value: 'xs' },
      ],
    },
  ],
  props: [
    { name: 'data-variant', type: '"default" | "outline" | "muted"', default: '"default"', desc: 'Row surface: transparent, bordered, or muted tint.' },
    { name: 'data-size', type: '"default" | "sm" | "xs"', default: '"default"', desc: 'Row density; xs also shrinks the description text and the group gap.' },
    { name: 'data-variant', type: '"default" | "icon" | "image"', default: '"default"', desc: 'On .sheerly-item-media: sizes icons (16px) or the image box (40px; 32px sm, 24px xs).' },
  ],
  render(s) {
    return (
      <ItemGroup className="w-80">
        <Item data-variant={s['data-variant']} data-size={s['data-size']}>
          <ItemHeader>
            <span className="text-xs font-medium text-(--sheerly-muted-foreground)">ACCOUNT</span>
            <Badge data-variant="secondary">New</Badge>
          </ItemHeader>
          <ItemMedia data-variant="icon"><InboxIcon /></ItemMedia>
          <ItemContent>
            <ItemTitle>Security Alert</ItemTitle>
            <ItemDescription>New login detected from unknown device.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button data-variant="outline" data-size="sm">Review</Button>
          </ItemActions>
          <ItemFooter>
            <span className="text-xs text-(--sheerly-muted-foreground)">Updated 2h ago</span>
            <Button data-variant="outline" data-size="sm">Save</Button>
          </ItemFooter>
        </Item>
        <ItemSeparator />
        <Item as="a" href="#" data-variant={s['data-variant']} data-size={s['data-size']}>
          <ItemMedia>
            <Avatar data-size="lg">
              <AvatarImage src="https://github.com/shadcn.png" alt="" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Visit our documentation</ItemTitle>
            <ItemDescription>Learn how to get started with our components.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <ChevronRightIcon width="16" height="16" />
          </ItemActions>
        </Item>
        <Item data-variant="muted" data-size={s['data-size']}>
          <ItemMedia data-variant="image">
            <img src="https://avatar.vercel.sh/item.png" alt="" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Your profile has been verified.</ItemTitle>
          </ItemContent>
        </Item>
      </ItemGroup>
    )
  },
} satisfies ComponentDocs
