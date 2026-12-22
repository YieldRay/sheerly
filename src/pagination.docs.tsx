import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from './index'
import { UNSET, autofocusItem, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Pagination',
  description: 'Page navigation with previous / next links; pages omitted from the row sit behind an ellipsis menu (a decorative span by default; pass as="button" to expose it).',
  controls: [
    {
      key: 'data-size', label: 'Link size', type: 'select',
      options: [
        { label: 'Default', value: '' },
        { label: 'SM', value: 'sm' },
        { label: 'LG', value: 'lg' },
      ],
    },
  ],
  props: [
    { name: 'aria-current', type: '"page"', default: UNSET, desc: 'Marks the active page link.' },
    { name: 'data-role', type: '"previous" | "next"', default: UNSET, desc: 'Adds the leading/trailing chevron on prev/next links.' },
    { name: 'data-size', type: '"sm" | "lg"', default: UNSET, desc: 'Link size; unset uses the default 32px button scale.' },
    { name: 'aria-disabled', type: '"true"', default: UNSET, desc: 'Disables a link (e.g. at the first/last page).' },
  ],
  render(s) {
    const size = s['data-size'] || undefined
    const page = 2
    const pages = [1, 2, 3, 5]
    const hidden = [4]
    return (
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" data-size={size} onClick={(e) => e.preventDefault()} />
          </PaginationItem>
          {pages.slice(0, 3).map((n) => (
            <PaginationItem key={n}>
              <PaginationLink
                href="#"
                data-size={size}
                isActive={n === page}
                onClick={(e) => e.preventDefault()}
              >
                {n}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <DropdownMenu>
              <PaginationEllipsis
                as="button"
                commandfor="$page-menu"
                command="toggle-popover"
                aria-haspopup="menu"
                aria-label="Show hidden pages"
              />
              {/* min-w-0 clears the surface's 8rem floor so the width tracks the hidden numbers. */}
              <DropdownMenuContent id="$page-menu" className="min-w-0" popover="" role="menu">
                {hidden.map((n, i) => (
                  <DropdownMenuItem
                    key={n}
                    {...(i === 0 ? autofocusItem : {})}
                    role="menuitem"
                    data-selected={n === page || undefined}
                    commandfor="$page-menu"
                    command="hide-popover"
                  >
                    {n}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink
              href="#"
              data-size={size}
              isActive={false}
              onClick={(e) => e.preventDefault()}
            >
              5
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" data-size={size} onClick={(e) => e.preventDefault()} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    )
  },
} satisfies ComponentDocs
