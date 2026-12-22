import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from './index'
import type { ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Avatar',
  description: 'A user avatar with image or initials fallback, in four sizes.',
  controls: [
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'SM', value: 'sm' },
        { label: 'Default', value: 'default' },
        { label: 'LG', value: 'lg' },
        { label: 'XL', value: 'xl' },
      ],
    },
  ],
  props: [
    { name: 'data-size', type: '"sm" | "default" | "lg" | "xl"', default: '"default"', desc: 'sm (24px), default (32px), lg (40px), xl (56px).' },
  ],
  render(s) {
    return (
      <div className="flex items-center gap-6">
        <Avatar data-size={s['data-size']}>
          <AvatarImage src="https://github.com/shadcn.png" alt="avatar" />
          <AvatarFallback>CN</AvatarFallback>
          <AvatarBadge />
        </Avatar>
        <AvatarGroup>
          <Avatar><AvatarImage src="https://github.com/shadcn.png" alt="shadcn" /></Avatar>
          <Avatar><AvatarFallback>CN</AvatarFallback></Avatar>
          <Avatar><AvatarFallback>JD</AvatarFallback></Avatar>
          <AvatarGroupCount>+5</AvatarGroupCount>
        </AvatarGroup>
      </div>
    )
  },
} satisfies ComponentDocs
