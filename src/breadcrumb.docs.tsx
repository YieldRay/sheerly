import { Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator, DropdownMenu, DropdownMenuContent, DropdownMenuItem } from './index'
import { UNSET, NONE, autofocusItem, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Breadcrumb',
  description: 'Displays the path to the current resource using a hierarchy of links.',
  controls: [
    {
      key: 'separator', label: 'Separator', type: 'select', default: 'chevron',
      options: [
        { label: 'Chevron', value: 'chevron' },
        { label: 'Slash', value: 'slash' },
        { label: 'Dot', value: 'dot' },
      ],
    },
  ],
  props: [
    { name: 'aria-current', type: '"page"', default: UNSET, desc: 'Marks the current page on .sheerly-breadcrumb-page.' },
    { name: 'aria-disabled', type: '"true"', default: UNSET, desc: 'Makes the current page non-interactive.' },
    { name: 'children', type: 'ReactNode', default: NONE, desc: 'Custom separator glyph; when empty a chevron is embedded via CSS.' },
  ],
  render(s) {
    const sep = s.separator || 'chevron'
    const glyph = sep === 'slash' ? '/' : sep === 'dot' ? '\u00B7' : ''
    const separator = (
      <BreadcrumbSeparator>{glyph}</BreadcrumbSeparator>
    )
    return (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#" onClick={(e) => e.preventDefault()}>Home</BreadcrumbLink>
          </BreadcrumbItem>
          {separator}
          <BreadcrumbItem>
            <DropdownMenu>
              <BreadcrumbEllipsis
                as="button"
                commandfor="$crumb-menu"
                command="toggle-popover"
                aria-haspopup="menu"
                aria-label="Toggle menu"
              />
              <DropdownMenuContent id="$crumb-menu" popover="" role="menu">
                <DropdownMenuItem {...autofocusItem} role="menuitem" commandfor="$crumb-menu" command="hide-popover">Documentation</DropdownMenuItem>
                <DropdownMenuItem role="menuitem" commandfor="$crumb-menu" command="hide-popover">Themes</DropdownMenuItem>
                <DropdownMenuItem role="menuitem" commandfor="$crumb-menu" command="hide-popover">GitHub</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </BreadcrumbItem>
          {separator}
          <BreadcrumbItem>
            <BreadcrumbLink href="#" onClick={(e) => e.preventDefault()}>Components</BreadcrumbLink>
          </BreadcrumbItem>
          {separator}
          <BreadcrumbItem>
            <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    )
  },
} satisfies ComponentDocs
