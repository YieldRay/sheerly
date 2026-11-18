// Each named component export supplies metadata, controls, a props table, and
// render(state). Snippets serialize the mounted DOM, including live native state.
//
// StateProxy resolves URL strings with control defaults:
// - boolean: presence becomes true; assign true/false to add/remove the key.
//   Use for native boolean attributes or demo switches such as icon/footer.
// - text/select: string or undefined; assign null to remove the key. Empty text
//   is retained; an empty select resets to its default. Invalid options reset too.
//   String-valued states such as aria-invalid use select, not boolean.
// Bind controlled inputs with `value={s.value ?? ''}` and write preview changes
// back through the proxy. Uncontrolled example fields only update the snippet.
// Controls may describe demo content, HTML attributes, or inline "--*" CSS vars.

import type { CSSProperties, ReactNode } from 'react'
import type { PositionArea } from './lib/position-area'
import { PlusIcon, ItalicIcon, InboxIcon, ChevronRightIcon } from './components/icons'
import {
  Accordion,
  AccordionContent,
  AccordionGroup,
  Alert,
  AlertAction,
  AlertDescription,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertIcon,
  AlertTitle,
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
  Badge,
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Carousel,
  CarouselItem,
  Checkbox,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandGroupHeading,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  Dialog,
  DialogBody,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
  HoverCard,
  HoverCardContent,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
  Kbd,
  KbdGroup,
  Label,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  Progress,
  ProgressGroup,
  ProgressLabel,
  ProgressValue,
  Radio,
  RadioGroup,
  Scrollbar,
  Scroller,
  Select,
  Separator,
  Sheet,
  SheetBody,
  SheetClose,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
  SidebarToggleState,
  SidebarTrigger,
  SidebarWrapper,
  Skeleton,
  Slider,
  Spinner,
  Switch,
  Table,
  TableContainer,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
  TooltipContent,
  Typography,
} from '../src/index'

export type Control = {
  key: string
  label: string
  default?: string
} & ({ type: 'select'; options: { label: string; value: string }[] }
  | { type: 'boolean' | 'text' })

export interface PropRow {
  /** Attribute, CSS property, component part, or native method. */
  name: string
  /** Display-only type hint, not the serializer's attribute schema. */
  type: string
  default: string
  desc: string
}

/** All values are strings. A key present == attribute set; absent == omitted. */
export type State = Record<string, string>

// Control types govern values at runtime; a heterogeneous index needs `any`
// to support both native string and boolean props without per-entry casts.
export type StateProxy = Record<string, any>

export interface Component {
  slug: string
  name: string
  description: string
  controls: Control[]
  props: PropRow[]
  render: (s: StateProxy) => ReactNode
}

/* --- Render helpers --- */

// Default-column display values: unset string and not applicable.
const UNSET = '""'
const NONE = '\u2014'

// Keyword groups follow the position-area grammar; combinations are built below.
const X_AXIS = [
  'left', 'center', 'right', 'span-left', 'span-right',
  'x-start', 'x-end', 'span-x-start', 'span-x-end',
  'self-x-start', 'self-x-end', 'span-self-x-start', 'span-self-x-end',
  'span-all',
] as const satisfies readonly PositionArea[]
const Y_AXIS = [
  'top', 'center', 'bottom', 'span-top', 'span-bottom',
  'y-start', 'y-end', 'span-y-start', 'span-y-end',
  'self-y-start', 'self-y-end', 'span-self-y-start', 'span-self-y-end',
  'span-all',
] as const satisfies readonly PositionArea[]
const BLOCK_AXIS = ['block-start', 'center', 'block-end', 'span-block-start', 'span-block-end', 'span-all'] as const satisfies readonly PositionArea[]
const INLINE_AXIS = ['inline-start', 'center', 'inline-end', 'span-inline-start', 'span-inline-end', 'span-all'] as const satisfies readonly PositionArea[]
const SELF_BLOCK_AXIS = ['self-block-start', 'self-block-end', 'span-self-block-start', 'span-self-block-end', 'span-all'] as const satisfies readonly PositionArea[]
const SELF_INLINE_AXIS = ['self-inline-start', 'self-inline-end', 'span-self-inline-start', 'span-self-inline-end', 'span-all'] as const satisfies readonly PositionArea[]
const START_END = ['start', 'center', 'end', 'span-start', 'span-end', 'span-all'] as const satisfies readonly PositionArea[]
const SELF_START_END = ['self-start', 'center', 'self-end', 'span-self-start', 'span-self-end', 'span-all'] as const satisfies readonly PositionArea[]

// The cast covers the combination of two keywords; the groups above are what the
// type checks, so an unknown keyword fails to compile.
/** A `||` group: either side, or both, in either order. */
const eitherOrder = <A extends PositionArea, B extends PositionArea>(
  a: readonly A[],
  b: readonly B[],
): PositionArea[] =>
  [...a, ...b, ...a.flatMap((x) => b.flatMap((y) => [`${x} ${y}`, `${y} ${x}`]))] as PositionArea[]

/** A `{1,2}` group: one keyword, or two. */
const oneOrTwo = <A extends PositionArea>(x: readonly A[]): PositionArea[] =>
  [...x, ...x.flatMap((a) => x.map((b) => `${a} ${b}`))] as PositionArea[]

const POSITION_AREA_VALUES: PositionArea[] = [
  ...new Set([
    ...eitherOrder(X_AXIS, Y_AXIS),
    ...eitherOrder(BLOCK_AXIS, INLINE_AXIS),
    ...eitherOrder(SELF_BLOCK_AXIS, SELF_INLINE_AXIS),
    ...oneOrTwo(START_END),
    ...oneOrTwo(SELF_START_END),
  ]),
]

const POSITION_AREA_OPTIONS = POSITION_AREA_VALUES.map((value) => ({ label: value, value }))

// Omit unset custom properties and implicit defaults from the inline style.
const cssVars = (
  s: StateProxy,
  keys: string[],
  defaults: Record<string, string> = {},
  base?: CSSProperties,
): CSSProperties | undefined => {
  const style: Record<string, string> = {}
  for (const k of keys) {
    if (!(k in s)) continue
    const v = s[k]
    if (v === '' || v === defaults[k]) continue
    style[k] = v
  }
  const merged = { ...(base as Record<string, unknown>), ...style }
  return Object.keys(merged).length ? (merged as CSSProperties) : undefined
}

const ariaInvalidControl = {
  key: 'aria-invalid', label: 'Invalid', type: 'select',
  options: [
    { label: 'Unset', value: '' },
    { label: 'True', value: 'true' },
    { label: 'False', value: 'false' },
  ],
} satisfies Control

/* --- Components --- */

const button: Component = {
  slug: 'button',
  name: 'Button',
  description:
    'A primary action — link or button — in seven variants, four sizes, with an optional icon.',
  controls: [
    { key: 'label', label: 'Label', type: 'text', default: 'Label' },
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'primary',
      options: [
        { label: 'Primary', value: 'primary' },
        { label: 'Secondary', value: 'secondary' },
        { label: 'Muted', value: 'muted' },
        { label: 'Ghost', value: 'ghost' },
        { label: 'Outline', value: 'outline' },
        { label: 'Destructive', value: 'destructive' },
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
      ],
    },
    {
      key: 'data-rounded', label: 'Shape', type: 'select',
      options: [
        { label: 'Square', value: '' },
        { label: 'Rounded', value: 'full' },
      ],
    },
    { key: 'icon', label: 'Leading icon', type: 'boolean' },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'data-variant', type: '"primary" | "secondary" | "muted" | "ghost" | "outline" | "destructive" | "link"', default: '"primary"', desc: 'Visual style.' },
    { name: 'data-size', type: '"xs" | "sm" | "default" | "lg"', default: '"default"', desc: 'xs (24px), sm (28px), default (32px), lg (36px).' },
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
        {s.icon && <PlusIcon data-icon="inline-start" />}
        {s.label}
      </Button>
    )
  },
}

const buttonGroup: Component = {
  slug: 'button-group',
  name: 'Button Group',
  description:
    'A container that fuses related buttons — or buttons with an input, select or text — into one bar. Nest groups to space sub-groups apart.',
  controls: [
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'outline',
      options: [
        { label: 'Outline', value: 'outline' },
        { label: 'Secondary', value: 'secondary' },
      ],
    },
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical', value: 'vertical' },
      ],
    },
    { key: 'separator', label: 'Separator', type: 'boolean' },
  ],
  props: [
    { name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', desc: 'Stacking direction (on the root).' },
    { name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"vertical"', desc: 'Divider direction (on .sheerly-button-group-separator).' },
    { name: 'role', type: '"group"', default: UNSET, desc: 'On the root; the React wrapper sets it for you.' },
  ],
  render(s) {
    const vertical = s['data-orientation'] === 'vertical'
    return (
      <div className="flex flex-col gap-6">
        <ButtonGroup aria-label="Button group" data-orientation={s['data-orientation']}>
          <Button data-variant={s['data-variant']} type="button">Button</Button>
          {s.separator && (
            <ButtonGroupSeparator data-orientation={vertical ? 'horizontal' : undefined} />
          )}
          <Button data-variant={s['data-variant']} type="button">Group</Button>
          <Button data-variant={s['data-variant']} data-size="icon" type="button" aria-label="Add">
            <PlusIcon />
          </Button>
        </ButtonGroup>
        <ButtonGroup aria-label="Filter group" data-orientation={s['data-orientation']}>
          <ButtonGroupText>Sort by</ButtonGroupText>
          <Input type="text" placeholder="Type to filter…" aria-label="Filter" />
          <Button data-variant={s['data-variant']} type="button">Apply</Button>
        </ButtonGroup>
      </div>
    )
  },
}

const input: Component = {
  slug: 'input',
  name: 'Input',
  description: 'A single-line text field in three sizes, with error and disabled states.',
  controls: [
    { key: 'value', label: 'Value', type: 'text', default: '' },
    { key: 'placeholder', label: 'Placeholder', type: 'text', default: 'Email' },
    {
      key: 'type', label: 'Type', type: 'select', default: 'text',
      options: [
        { label: 'Text', value: 'text' },
        { label: 'Email', value: 'email' },
        { label: 'Password', value: 'password' },
      ],
    },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'SM', value: 'sm' },
        { label: 'Default', value: 'default' },
        { label: 'LG', value: 'lg' },
      ],
    },
    ariaInvalidControl,
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'type', type: 'string', default: '"text"', desc: 'Native input type.' },
    { name: 'value', type: 'string', default: UNSET, desc: 'Field value.' },
    { name: 'placeholder', type: 'string', default: UNSET, desc: 'Placeholder text.' },
    { name: 'data-size', type: '"sm" | "default" | "lg"', default: '"default"', desc: 'sm (28px), default (32px), lg (36px).' },
    { name: 'aria-invalid', type: '"true" | "false"', default: UNSET, desc: 'Shows the destructive error ring.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the field.' },
  ],
  render(s) {
    return (
      <Input
        className="w-65"
        aria-label={s.placeholder || 'Text input'}
        type={s.type}
        value={s.value ?? ''}
        onChange={(e) => { s.value = e.target.value }}
        placeholder={s.placeholder}
        data-size={s['data-size']}
        aria-invalid={s['aria-invalid']}
        disabled={s.disabled}
      />
    )
  },
}

const badge: Component = {
  slug: 'badge',
  name: 'Badge',
  description: 'A small pill-shaped label in nine color variants.',
  controls: [
    { key: 'label', label: 'Label', type: 'text', default: 'Badge' },
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Secondary', value: 'secondary' },
        { label: 'Destructive', value: 'destructive' },
        { label: 'Outline', value: 'outline' },
        { label: 'Ghost', value: 'ghost' },
        { label: 'Link', value: 'link' },
        { label: 'Success', value: 'success' },
        { label: 'Warning', value: 'warning' },
        { label: 'Error', value: 'error' },
        { label: 'Blue', value: 'blue' },
      ],
    },
    { key: 'icon', label: 'Leading icon', type: 'boolean' },
  ],
  props: [
    { name: 'data-variant', type: '"default" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "blue"', default: '"default"', desc: 'Color variant. Hover states apply when rendered as a link.' },
    { name: 'data-icon', type: '"inline-start" | "inline-end"', default: UNSET, desc: 'On an svg child: tightens the padding on that side.' },
    { name: 'aria-invalid', type: '"true"', default: UNSET, desc: 'Destructive border + ring.' },
  ],
  render(s) {
    return (
      <Badge data-variant={s['data-variant']}>
        {s.icon && <PlusIcon data-icon="inline-start" />}
        {s.label}
      </Badge>
    )
  },
}

const alert: Component = {
  slug: 'alert',
  name: 'Alert',
  description:
    'A callout for user attention. The leading icon is embedded in CSS and swaps per variant; a custom icon child replaces it.',
  controls: [
    { key: 'title', label: 'Title', type: 'text', default: 'Heads up!' },
    {
      key: 'description',
      label: 'Description',
      type: 'text',
      default: 'Style native HTML with Sheerly component classes.',
    },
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
    { name: 'sheerly-alert-icon', type: 'class', default: NONE, desc: 'On a direct-child icon with content: replaces the embedded glyph (an empty slot keeps the builtin).' },
  ],
  render(s) {
    return (
      <Alert data-variant={s['data-variant']}>
        {s.icon && <AlertIcon as={InboxIcon} />}
        <AlertTitle>{s.title}</AlertTitle>
        <AlertDescription>{s.description}</AlertDescription>
        <AlertAction>
          <Button data-variant="outline" data-size="sm">Undo</Button>
        </AlertAction>
      </Alert>
    )
  },
}

const switchComp: Component = {
  slug: 'switch',
  name: 'Switch',
  description: 'A toggle switch built on a native checkbox with role="switch".',
  controls: [
    { key: 'label', label: 'Label', type: 'text', default: 'Notifications' },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'SM', value: 'sm' },
      ],
    },
    { key: 'checked', label: 'Checked', type: 'boolean' },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'checked', type: 'boolean', default: NONE, desc: 'On/off state.' },
    { name: 'data-size', type: '"default" | "sm"', default: '"default"', desc: 'Size.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the switch.' },
  ],
  render(s) {
    return (
      <div className="flex items-center gap-2">
        <Switch
          id="sw"
          data-size={s['data-size']}
          checked={s.checked}
          onChange={(e) => { s.checked = e.target.checked }}
          disabled={s.disabled}
        />
        <Label htmlFor="sw">{s.label}</Label>
      </div>
    )
  },
}

const avatar: Component = {
  slug: 'avatar',
  name: 'Avatar',
  description: 'A user avatar with image or initials fallback, in four sizes.',
  controls: [
    {
      key: 'kind', label: 'Content', type: 'select', default: 'image',
      options: [
        { label: 'Image', value: 'image' },
        { label: 'Fallback', value: 'fallback' },
      ],
    },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'SM', value: 'sm' },
        { label: 'Default', value: 'default' },
        { label: 'LG', value: 'lg' },
        { label: 'XL', value: 'xl' },
      ],
    },
    { key: 'initials', label: 'Initials', type: 'text', default: 'CN' },
    { key: 'badge', label: 'Badge', type: 'boolean' },
  ],
  props: [
    { name: 'data-size', type: '"sm" | "default" | "lg" | "xl"', default: '"default"', desc: 'sm (24px), default (32px), lg (40px), xl (56px).' },
  ],
  render(s) {
    return (
      <div className="flex items-center gap-6">
        <Avatar data-size={s['data-size']}>
          {s.kind === 'fallback'
            ? <AvatarFallback>{s.initials}</AvatarFallback>
            : <AvatarImage src="https://github.com/shadcn.png" alt="avatar" />}
          {s.badge && <AvatarBadge />}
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
}

const progress: Component = {
  slug: 'progress',
  name: 'Progress',
  description: 'A native progress bar in five color variants and three sizes. Compose label and value text with ProgressGroup, ProgressLabel, and ProgressValue.',
  controls: [
    { key: 'value', label: 'Value', type: 'text', default: '60' },
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Blue', value: 'blue' },
        { label: 'Success', value: 'success' },
        { label: 'Error', value: 'error' },
        { label: 'Warning', value: 'warning' },
      ],
    },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'SM', value: 'sm' },
        { label: 'Default', value: 'default' },
        { label: 'LG', value: 'lg' },
      ],
    },
    { key: 'label', label: 'Label', type: 'text', default: '' },
  ],
  props: [
    { name: 'value', type: 'number', default: UNSET, desc: 'Current value (0-max).' },
    { name: 'data-variant', type: '"default" | "blue" | "success" | "error" | "warning"', default: '"default"', desc: 'Color variant.' },
    { name: 'data-size', type: '"sm" | "default" | "lg"', default: '"default"', desc: 'sm (4px), default (8px), lg (12px).' },
  ],
  render(s) {
    if (!s.label) {
      return (
        <div className="w-70">
          <Progress
            aria-label="Progress"
            data-variant={s['data-variant']}
            data-size={s['data-size']}
            value={Number(s.value) || 0}
            max={100}
          />
        </div>
      )
    }
    return (
      <ProgressGroup className="w-70">
        <ProgressLabel htmlFor="progress-demo">{s.label}</ProgressLabel>
        <ProgressValue>{Number(s.value) || 0}%</ProgressValue>
        <Progress
          id="progress-demo"
          data-variant={s['data-variant']}
          data-size={s['data-size']}
          value={Number(s.value) || 0}
          max={100}
        />
      </ProgressGroup>
    )
  },
}

const spinner: Component = {
  slug: 'spinner',
  name: 'Spinner',
  description: 'An animated loading spinner in four sizes. The glyph is embedded in CSS, so no <svg> child is needed.',
  controls: [
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'SM', value: 'sm' },
        { label: 'Default', value: 'default' },
        { label: 'MD', value: 'md' },
        { label: 'LG', value: 'lg' },
      ],
    },
  ],
  props: [{ name: 'data-size', type: '"sm" | "default" | "md" | "lg"', default: '"default"', desc: 'Size.' }],
  render(s) {
    return (
      <Spinner data-size={s['data-size']} role="status" aria-label="Loading" />
    )
  },
}

const label: Component = {
  slug: 'label',
  name: 'Label',
  description: 'A form label with an optional disabled (muted) state.',
  controls: [
    { key: 'text', label: 'Text', type: 'text', default: 'Username' },
    {
      key: 'data-disabled', label: 'Disabled', type: 'select',
      options: [
        { label: 'Unset', value: '' },
        { label: 'True', value: 'true' },
      ],
    },
  ],
  props: [
    { name: 'for', type: 'string', default: UNSET, desc: 'ID of the associated control.' },
    { name: 'data-disabled', type: '"true"', default: NONE, desc: 'Muted state.' },
  ],
  render(s) {
    return (
      <Label data-disabled={s['data-disabled']}>
        {s.text}
      </Label>
    )
  },
}

const textarea: Component = {
  slug: 'textarea',
  name: 'Textarea',
  description: 'A multi-line text field that auto-sizes to its content.',
  controls: [
    { key: 'value', label: 'Value', type: 'text', default: '' },
    { key: 'placeholder', label: 'Placeholder', type: 'text', default: 'Write something...' },
    ariaInvalidControl,
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'value', type: 'string', default: UNSET, desc: 'Field value.' },
    { name: 'placeholder', type: 'string', default: UNSET, desc: 'Placeholder text.' },
    { name: 'aria-invalid', type: '"true" | "false"', default: UNSET, desc: 'Shows the error ring.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the field.' },
  ],
  render(s) {
    return (
      <Textarea
        className="w-75"
        aria-label={s.placeholder || 'Message'}
        value={s.value ?? ''}
        onChange={(e) => { s.value = e.target.value }}
        placeholder={s.placeholder}
        aria-invalid={s['aria-invalid']}
        disabled={s.disabled}
      />
    )
  },
}

const checkbox: Component = {
  slug: 'checkbox',
  name: 'Checkbox',
  description: 'A checkbox with checked, disabled and invalid states.',
  controls: [
    { key: 'label', label: 'Label', type: 'text', default: 'Accept terms' },
    { key: 'checked', label: 'Checked', type: 'boolean' },
    ariaInvalidControl,
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'checked', type: 'boolean', default: NONE, desc: 'Checked state.' },
    { name: 'aria-invalid', type: '"true" | "false"', default: UNSET, desc: 'Shows the error ring.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the checkbox.' },
  ],
  render(s) {
    return (
      <div className="flex items-center gap-2">
        <Checkbox
          id="cb"
          checked={s.checked}
          onChange={(e) => { s.checked = e.target.checked }}
          aria-invalid={s['aria-invalid']}
          disabled={s.disabled}
        />
        <Label htmlFor="cb">{s.label}</Label>
      </div>
    )
  },
}

const kbd: Component = {
  slug: 'kbd',
  name: 'Kbd',
  description: 'Keyboard key hints, optionally grouped into a combo.',
  controls: [{ key: 'keys', label: 'Keys (comma sep)', type: 'text', default: '\u2318, K' }],
  props: [],
  render(s) {
    const keys = String(s.keys || '').split(',').map((k) => k.trim()).filter(Boolean)
    return (
      <KbdGroup>
        {keys.map((k, i) => <Kbd key={i}>{k}</Kbd>)}
      </KbdGroup>
    )
  },
}

const separator: Component = {
  slug: 'separator',
  name: 'Separator',
  description: 'A thin dividing line, horizontal or vertical.',
  controls: [
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical', value: 'vertical' },
      ],
    },
  ],
  props: [{ name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', desc: 'Line direction.' }],
  render(s) {
    if (s['data-orientation'] === 'vertical') {
      return (
        <div className="flex h-6 items-center gap-3">
          <span className="text-sm">Docs</span>
          <Separator data-orientation="vertical" />
          <span className="text-sm">Source</span>
        </div>
      )
    }
    return (
      <div className="w-70">
        <p className="text-sm">Above</p>
        <Separator className="my-2" />
        <p className="text-sm">Below</p>
      </div>
    )
  },
}

const slider: Component = {
  slug: 'slider',
  name: 'Slider',
  description: 'A native range input styled as a slider.',
  controls: [
    { key: 'value', label: 'Value', type: 'text', default: '50' },
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical', value: 'vertical' },
      ],
    },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'value', type: 'number', default: UNSET, desc: 'Current value.' },
    { name: 'min / max', type: 'number', default: '0 / 100', desc: 'Range bounds.' },
    { name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', desc: 'Vertical puts min at the bottom; set your own height.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the slider.' },
  ],
  render(s) {
    const vertical = s['data-orientation'] === 'vertical'
    return (
      <Slider
        className={vertical ? 'h-40' : 'w-70'}
        aria-label="Volume"
        min={0}
        max={100}
        value={Number(s.value) || 0}
        onChange={(e) => { s.value = e.target.value }}
        disabled={s.disabled}
        data-orientation={s['data-orientation']}
      />
    )
  },
}

const select: Component = {
  slug: 'select',
  name: 'Select',
  description: 'A styled native select using the customizable select API (appearance: base-select).',
  controls: [
    {
      key: 'value', label: 'Value', type: 'select', default: '',
      options: [
        { label: 'Choose an option', value: '' },
        { label: 'Option 1', value: '1' },
        { label: 'Option 2', value: '2' },
        { label: 'Option 3', value: '3' },
      ],
    },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'SM', value: 'sm' },
        { label: 'Default', value: 'default' },
        { label: 'LG', value: 'lg' },
      ],
    },
    ariaInvalidControl,
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'data-size', type: '"sm" | "default" | "lg"', default: '"default"', desc: 'Size.' },
    { name: 'aria-invalid', type: '"true" | "false"', default: UNSET, desc: 'Shows the error ring.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the select.' },
  ],
  render(s) {
    return (
      <Select
        aria-label="Select option"
        data-size={s['data-size']}
        aria-invalid={s['aria-invalid']}
        disabled={s.disabled}
        value={s.value || ''}
        onChange={(e) => { s.value = e.target.value }}
      >
        <option value="">Choose an option</option>
        <option value="1">Option 1</option>
        <option value="2">Option 2</option>
        <option value="3">Option 3</option>
      </Select>
    )
  },
}

const tabs: Component = {
  slug: 'tabs',
  name: 'Tabs',
  description: 'A tabbed interface in a default or line variant. The list composes the Scroller: an overflowing tab bar stays on one line with prev/next chevrons that page through the row and settle on tab edges (mandatory snapping) — edge fades via data-affordance="fade". The chevrons float outside the list: reserve room around it (block padding for vertical lists), and inside a scrolling pane add contain: paint so they clip to it.',
  controls: [
    {
      key: 'active', label: 'Active tab', type: 'select', default: 'account',
      options: [
        { label: 'Account', value: 'account' },
        { label: 'Password', value: 'password' },
        { label: 'Notifications', value: 'notifications' },
        { label: 'Appearance', value: 'appearance' },
        { label: 'Billing', value: 'billing' },
        { label: 'Sessions', value: 'sessions' },
        { label: 'Security', value: 'security' },
        { label: 'Integrations', value: 'integrations' },
      ],
    },
    {
      key: 'data-variant', label: 'Variant', type: 'select',
      options: [
        { label: 'Default', value: '' },
        { label: 'Line', value: 'line' },
      ],
    },
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical', value: 'vertical' },
      ],
    },
    { key: 'narrow', label: 'Narrow (force overflow)', type: 'boolean' },
    { key: 'tall', label: 'Tall (force vertical overflow)', type: 'boolean' },
    {
      key: 'data-affordance', label: 'Affordance', type: 'select',
      options: [
        { label: 'Buttons', value: '' },
        { label: 'Fade', value: 'fade' },
        { label: 'None', value: 'none' },
      ],
    },
  ],
  props: [
    { name: 'data-variant', type: '"line"', default: UNSET, desc: 'Variant (on the list); omit for the default style.' },
    { name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', desc: 'On the root and the list for vertical: the root stacks list and panels side by side; the list switches the composed scroller to the block axis (up/down chevrons). Cap the list height to overflow.' },
    { name: 'data-affordance', type: '"fade" | "none"', default: UNSET, desc: 'On the list (with the sheerly-scroller class): overflow affordance — default (unset) generates chevrons that page through the row, "fade" gradient edge fades, "none" neither.' },
    { name: 'data-button-visibility', type: '"auto" | "always"', default: '"auto"', desc: 'On the list: chevron reveal; "auto" (default) follows the pointer — hover/focus on hover-capable devices, always-on for touch. "always" forces on.' },
    { name: 'aria-selected', type: '"true" | "false"', default: UNSET, desc: 'Marks the active trigger.' },
    { name: 'aria-disabled', type: '"true"', default: UNSET, desc: 'Disabled appearance; use disabled on button triggers to prevent activation.' },
    { name: 'data-icon', type: '"inline-start" | "inline-end"', default: UNSET, desc: 'On an svg child: tightens trigger padding on that side.' },
    { name: 'contain: paint', type: 'CSS', default: NONE, desc: 'On a scrolling ancestor: makes it the clipping box for the floating chevrons, so a scrolled pane never lets them paint over surrounding chrome. Reserve room for the list inside it.' },
  ],
  render(s) {
    const active = s.active || 'account'
    const tabList: [string, string, string][] = [
      ['account', 'Account', 'Make changes to your account here.'],
      ['password', 'Password', 'Change your password here.'],
      ['notifications', 'Notifications', 'Configure notification channels and frequency.'],
      ['appearance', 'Appearance', 'Adjust theme, density, and motion.'],
      ['billing', 'Billing', 'Manage your plan and payment method.'],
      ['sessions', 'Sessions', 'Review and revoke active sessions.'],
      ['security', 'Security', 'Two-factor authentication and recovery codes.'],
      ['integrations', 'Integrations', 'Connected apps and webhooks.'],
    ]
    const body = tabList.find(([id]) => id === active)?.[2]
    const vertical = s['data-orientation'] === 'vertical'
    return (
      <Tabs
        className="w-100"
        data-orientation={s['data-orientation']}
        style={{
          ...(vertical ? { paddingBlock: '3rem' } : {}),
          ...(s.narrow && !vertical ? { maxWidth: '17rem' } : {}),
        }}
      >
        <TabsList
          data-orientation={s['data-orientation']}
          data-affordance={s['data-affordance'] || undefined}
          data-variant={s['data-variant']}
          style={vertical && s.tall ? { maxHeight: '13rem' } : undefined}
          aria-label="Account settings"
        >
          {tabList.map(([id, txt]) => (
            <TabsTrigger
              key={id}
              id={`tab-${id}`}
              type="button"
              aria-selected={active === id ? 'true' : 'false'}
              data-state={active === id ? 'active' : undefined}
              focusgroupstart={active === id ? '' : undefined}
              onClick={() => { s.active = id }}
            >
              {txt}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent aria-labelledby={`tab-${active}`} tabIndex={0}>
          <p className="py-2 text-sm">{body}</p>
        </TabsContent>
      </Tabs>
    )
  },
}

const tooltip: Component = {
  slug: 'tooltip',
  name: 'Tooltip',
  description: 'A hover/focus tooltip using popover="hint" + anchor positioning.',
  controls: [
    { key: 'text', label: 'Text', type: 'text', default: 'Add to library' },
    { key: '--sheerly-position-area', label: 'Position', type: 'select', default: 'block-start', options: POSITION_AREA_OPTIONS },
    { key: 'kbd', label: 'Kbd inside', type: 'boolean' },
  ],
  props: [
    { name: '--sheerly-position-area', type: '<position-area>', default: '"block-start"', desc: 'CSS var: placement relative to the anchor — block-start, top, span-all, …' },
  ],
  render(s) {
    const style = cssVars(s, ['--sheerly-position-area'], { '--sheerly-position-area': 'block-start' })
    // A unique anchor name needs no wrapper scope.
    const flatContentStyle = { ...style, positionAnchor: '--tip-flat' } as React.CSSProperties
    return (
      <div className="flex gap-4">
        <Tooltip style={style}>
          <Button data-variant="secondary" interestfor="tip-1">Hover me</Button>
          <TooltipContent id="tip-1" popover="hint">
            {s.text}
            {s.kbd && <> <Kbd>⌘K</Kbd></>}
          </TooltipContent>
        </Tooltip>
        <Button data-variant="secondary" interestfor="tip-2" style={{ anchorName: '--tip-flat' } as React.CSSProperties}>Hover me too</Button>
        <TooltipContent id="tip-2" popover="hint" style={flatContentStyle}>Second tooltip</TooltipContent>
      </div>
    )
  },
}

const popover: Component = {
  slug: 'popover',
  name: 'Popover',
  description: 'Displays rich content in a floating panel, triggered by a button (command/commandfor + anchor positioning).',
  controls: [
    { key: '--sheerly-position-area', label: 'Position', type: 'select', default: 'block-end', options: POSITION_AREA_OPTIONS },
  ],
  props: [
    { name: 'command', type: '"toggle-popover" | "show-popover" | "hide-popover"', default: NONE, desc: 'Invoker command on the trigger/close button.' },
    { name: 'commandfor', type: 'string', default: NONE, desc: 'id of the popover the button controls.' },
    { name: 'popover', type: '"auto" | "manual"', default: '"auto"', desc: 'Native popover attribute on .sheerly-popover-content.' },
    { name: '--sheerly-position-area', type: '<position-area>', default: '"block-end"', desc: 'CSS var: placement relative to the anchor — block-end, top, span-all, …' },
  ],
  render(s) {
    const style = cssVars(s, ['--sheerly-position-area'], { '--sheerly-position-area': 'block-end' })
    return (
      <Popover style={style}>
        <Button data-variant="outline" commandfor="$pop" command="toggle-popover">Open popover</Button>
        <PopoverContent id="$pop" popover="" style={{ width: 320, maxWidth: 'none' }}>
          <PopoverHeader>
            <PopoverTitle>Dimensions</PopoverTitle>
            <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
          </PopoverHeader>
          <div className="grid gap-2" style={{ marginTop: 12 }}>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="pop-w">Width</Label>
              <Input className="col-span-2 h-8" id="pop-w" defaultValue="100%" />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="pop-maxw">Max. width</Label>
              <Input className="col-span-2 h-8" id="pop-maxw" defaultValue="300px" />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="pop-h">Height</Label>
              <Input className="col-span-2 h-8" id="pop-h" defaultValue="25px" />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="pop-maxh">Max. height</Label>
              <Input className="col-span-2 h-8" id="pop-maxh" defaultValue="none" />
            </div>
          </div>
        </PopoverContent>
      </Popover>
    )
  },
}

const carousel: Component = {
  slug: 'carousel',
  name: 'Carousel',
  description: 'A pure-CSS carousel (no JS) built on scroll-snap + ::scroll-button() + ::scroll-marker, per the MDN CSS Carousels guide. Composes the Scroller; one slide per page; prev/next buttons and dot markers are browser-generated.',
  controls: [
    { key: 'slides', label: 'Slides', type: 'text', default: '5' },
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical', value: 'vertical' },
      ],
    },
    {
      key: 'data-align', label: 'Align', type: 'select', default: 'center',
      options: [
        { label: 'Start', value: 'start' },
        { label: 'Center', value: 'center' },
        { label: 'End', value: 'end' },
      ],
    },
  ],
  props: [
    { name: 'data-name', type: 'string', default: NONE, desc: 'On each item — accessible name for its generated scroll marker.' },
    { name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', desc: 'Scroll axis; vertical moves buttons above/below and markers to the side.' },
    { name: 'data-align', type: '"start" | "center" | "end"', default: '"center"', desc: 'Snap alignment of the slides.' },
    { name: 'style="width"', type: '<length> | <percentage>', default: '100%', desc: 'Slide width (.sheerly-carousel-item defaults to 100% = one per page; 50% = two, etc.).' },
  ],
  render(s) {
    const n = Math.max(1, Math.min(12, Number.parseInt(s.slides ?? '5', 10) || 5))
    const items = Array.from({ length: n }, (_, i) => i + 1)
    const vertical = s['data-orientation'] === 'vertical'
    // .sheerly-carousel-item defaults to width:100% (one per page); the author
    // still sizes the height/aspect-ratio.
    const itemStyle: React.CSSProperties = {
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      aspectRatio: '1', border: '1px solid var(--sheerly-border)',
      borderRadius: 'var(--sheerly-radius-xl)', fontSize: '2.25rem', fontWeight: 600,
    }
    return (
      <div style={vertical ? { padding: '3rem 0' } : { padding: '0 3rem' }}>
        <Carousel
          as="ul"
          data-orientation={s['data-orientation']}
          data-align={s['data-align']}
          style={{ width: '20rem', ...(vertical ? { height: '20rem' } : {}) } as React.CSSProperties}
        >
          {items.map((i) => (
            <CarouselItem as="li" key={i} data-name={`Slide ${i}`} style={itemStyle}>{i}</CarouselItem>
          ))}
        </Carousel>
      </div>
    )
  },
}

const scroller: Component = {
  slug: 'scroller',
  name: 'Scroller',
  description: 'A generic overflow container: the scrollbar is hidden and browser-generated chevron buttons appear while their direction has more content — on hover/keyboard focus for hover-capable pointers, always on touch. data-affordance="fade" swaps them for scroll-driven gradient edge fades. The chevrons float just outside the frame: leave the scroller room, and inside a scrolling pane add contain: paint so they clip to it.',
  controls: [
    { key: 'items', label: 'Items', type: 'text', default: '10' },
    {
      key: 'data-affordance', label: 'Affordance', type: 'select',
      options: [
        { label: 'Buttons', value: '' },
        { label: 'Fade', value: 'fade' },
        { label: 'None', value: 'none' },
      ],
    },
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical', value: 'vertical' },
      ],
    },
    { key: '--sheerly-scroll-button-size', label: 'Button size', type: 'text', default: 'calc(var(--sheerly-spacing) * 8)' },
    {
      key: 'data-button-visibility', label: 'Button visibility', type: 'select',
      options: [
        { label: 'Auto', value: '' },
        { label: 'Always', value: 'always' },
      ],
    },
  ],
  props: [
    { name: 'data-affordance', type: '"fade" | "none"', default: UNSET, desc: 'Overflow affordance; default (unset) generates hover-revealed scroll buttons, "fade" gradient edge fades, "none" neither.' },
    { name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', desc: 'Scroll axis; vertical swaps the chevrons for up/down.' },
    { name: 'data-button-visibility', type: '"auto" | "always"', default: '"auto"', desc: 'Chevron reveal; "auto" (default) follows the pointer — hover/focus on hover-capable devices, always-on for touch. "always" forces on everywhere.' },
    { name: '--sheerly-scroll-button-size', type: '<length>', default: 'calc(var(--sheerly-spacing) * 8)', desc: 'CSS var: chevron size — edge placement and centering follow it; keep >= 24px for the WCAG target-size minimum.' },
    { name: '--sheerly-fade-size', type: '<length>', default: 'calc(var(--sheerly-spacing) * 10)', desc: 'CSS var: reach of each edge fade (data-affordance="fade").' },
    { name: 'scroll-snap-type', type: 'none | x proximity | x mandatory', default: NONE, desc: 'Consumer-side snapping (this file sets none); with a snap step the buttons advance item-by-item.' },
    { name: 'contain: paint', type: 'CSS', default: NONE, desc: 'On a scrolling ancestor: makes it the clipping box for the floating chevrons, so a scrolled pane never lets them paint over surrounding chrome. Leave the scroller room inside it.' },
  ],
  render(s) {
    const n = Math.max(1, Math.min(24, Number.parseInt(s.items ?? '10', 10) || 10))
    const items = Array.from({ length: n }, (_, i) => i + 1)
    const vertical = s['data-orientation'] === 'vertical'
    const style = cssVars(
      s,
      ['--sheerly-fade-size', '--sheerly-scroll-button-size'],
      {
        '--sheerly-fade-size': 'calc(var(--sheerly-spacing) * 10)',
        '--sheerly-scroll-button-size': 'calc(var(--sheerly-spacing) * 8)',
      },
      {
        gap: 'calc(var(--sheerly-spacing) * 2)',
        width: vertical ? '10rem' : '20rem',
        ...(vertical ? { height: '12rem' } : {}),
      },
    )
    return (
      <div style={{ padding: vertical ? '3rem 0' : '0 3rem', display: 'flex', justifyContent: 'center' }}>
        <Scroller
          data-affordance={s['data-affordance'] || undefined}
          data-orientation={s['data-orientation']}
          data-button-visibility={s['data-button-visibility'] || undefined}
          style={style}
        >
          {items.map((i) => (
            <Button key={i} data-variant="outline">Item {i}</Button>
          ))}
        </Scroller>
      </div>
    )
  },
}

const hoverCard: Component = {
  slug: 'hover-card',
  name: 'Hover Card',
  description: 'For sighted users to preview content available behind a link — hover-triggered (popover="hint" + interestfor) with a neutral card surface.',
  controls: [
    { key: '--sheerly-position-area', label: 'Position', type: 'select', default: 'block-end', options: POSITION_AREA_OPTIONS },
    { key: '--sheerly-interest-delay', label: 'Delay', type: 'text', default: '0.2s' },
  ],
  props: [
    { name: 'interestfor', type: 'string', default: NONE, desc: 'id of the popover=hint content the trigger reveals on hover/focus.' },
    { name: 'popover', type: '"hint"', default: NONE, desc: 'Native popover attribute on .sheerly-hover-card-content.' },
    { name: '--sheerly-position-area', type: '<position-area>', default: '"block-end"', desc: 'CSS var: placement relative to the anchor — block-end, top, span-all, …' },
    { name: '--sheerly-interest-delay', type: '<time> [<time>]', default: '"0.2s"', desc: 'Trigger interest-delay (open [close]) before the card shows/hides.' },
  ],
  render(s) {
    const style = cssVars(s, ['--sheerly-position-area', '--sheerly-interest-delay'], { '--sheerly-position-area': 'block-end', '--sheerly-interest-delay': '0.2s' })
    return (
      <HoverCard style={style}>
        <Button data-variant="link" interestfor="$hc">@nextjs</Button>
        <HoverCardContent id="$hc" popover="hint" style={{ width: 320, maxWidth: 'none' }}>
          <div className="flex gap-4">
            <Avatar>
              <AvatarFallback>VC</AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1">
              <h4 className="text-sm font-semibold leading-none">@nextjs</h4>
              <p className="text-sm">The React Framework – created and maintained by @vercel.</p>
              <span className="text-xs text-(--sheerly-muted-foreground)">Joined December 2021</span>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    )
  },
}

// The platform focuses the first [autofocus] item when a popover shows; the
// lowercase attribute must reach the DOM (React's autoFocus only focuses on mount).
const autofocusItem = { autofocus: '' } as React.HTMLAttributes<HTMLElement>

const dropdownMenu: Component = {
  slug: 'dropdown-menu',
  name: 'Dropdown Menu',
  description:
    'A click-triggered menu built on the native popover API (command/commandfor) + anchor positioning. Submenus are nested popovers opened by their own sub-trigger invoker.',
  controls: [
    { key: '--sheerly-position-area', label: 'Position', type: 'select', default: 'block-end', options: POSITION_AREA_OPTIONS },
    { key: 'submenu', label: 'Submenu', type: 'boolean' },
    { key: 'checkable', label: 'Checkbox + radio items', type: 'boolean' },
    { key: 'destructive', label: 'Destructive item', type: 'boolean' },
    { key: 'disabled', label: 'Disable an item', type: 'boolean' },
  ],
  props: [
    { name: 'command', type: '"toggle-popover" | "show-popover" | "hide-popover"', default: NONE, desc: 'Invoker command on the root trigger or item; sub-triggers use popovertarget.' },
    { name: 'commandfor', type: 'string', default: NONE, desc: 'id of the root menu the button controls.' },
    { name: 'popover', type: '"auto" | "manual"', default: '"auto"', desc: 'Native popover attribute on .sheerly-dropdown-menu-content.' },
    { name: 'autofocus', type: 'boolean', default: NONE, desc: 'On the first item of a top-level menu: the platform moves focus there when the popover opens, so arrows work immediately; submenus keep focus on their trigger.' },
    { name: 'aria-expanded', type: '"true" | "false"', default: NONE, desc: 'On the invoker: the platform does not manage it — set it from your state; it also drives the pressed look.' },
    { name: 'data-variant', type: '"destructive"', default: UNSET, desc: 'Destructive styling on a .sheerly-dropdown-menu-item.' },
    { name: 'popovertarget', type: 'string', default: NONE, desc: 'On a .sheerly-dropdown-menu-sub-trigger: id of the submenu it opens (use with popovertargetaction="toggle").' },
    { name: '--sheerly-position-area', type: '<position-area>', default: '"block-end"', desc: 'CSS var: placement relative to the anchor — block-end, top, span-all, …' },
  ],
  render(s) {
    const style = cssVars(s, ['--sheerly-position-area'], { '--sheerly-position-area': 'block-end' })
    return (
      <DropdownMenu style={style}>
        <Button data-variant="outline" commandfor="$menu" command="toggle-popover" aria-haspopup="menu">Open</Button>
        <DropdownMenuContent id="$menu" popover="" role="menu">
          <DropdownMenuGroup role="group">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuItem {...autofocusItem} role="menuitem" commandfor="$menu" command="hide-popover">
              Profile
              <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem role="menuitem" commandfor="$menu" command="hide-popover">
              Billing
              <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem role="menuitem" commandfor="$menu" command="hide-popover" disabled={s.disabled}>
              Settings
              <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup role="group">
            <DropdownMenuItem role="menuitem" commandfor="$menu" command="hide-popover">Team</DropdownMenuItem>
            {s.submenu && (
              <DropdownMenuSub>
                <DropdownMenuSubTrigger role="menuitem" popoverTarget="$submenu" popoverTargetAction="toggle" aria-haspopup="menu">Invite users</DropdownMenuSubTrigger>
                <DropdownMenuSubContent id="$submenu" popover="" role="menu">
                  <DropdownMenuItem role="menuitem" commandfor="$menu" command="hide-popover">Email</DropdownMenuItem>
                  <DropdownMenuItem role="menuitem" commandfor="$menu" command="hide-popover">Message</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem role="menuitem" commandfor="$menu" command="hide-popover">More...</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            )}
          </DropdownMenuGroup>
          {s.checkable && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem>
                <input type="checkbox" defaultChecked /> Mark as Read
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>
                <input type="checkbox" /> Mute Conversation
              </DropdownMenuCheckboxItem>
              <DropdownMenuSeparator />
              <DropdownMenuGroup role="group" aria-label="Label as">
                <DropdownMenuLabel>Label as…</DropdownMenuLabel>
                <DropdownMenuRadioItem>
                  <input type="radio" name="$label" defaultChecked /> Personal
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem>
                  <input type="radio" name="$label" /> Work
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem>
                  <input type="radio" name="$label" /> Other
                </DropdownMenuRadioItem>
              </DropdownMenuGroup>
            </>
          )}
          {s.destructive && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem role="menuitem" data-variant="destructive" commandfor="$menu" command="hide-popover">Log out</DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    )
  },
}

const card: Component = {
  slug: 'card',
  name: 'Card',
  description: 'A content container with header, content and footer regions.',
  controls: [
    { key: 'title', label: 'Title', type: 'text', default: 'Notifications' },
    { key: 'description', label: 'Description', type: 'text', default: 'You have 3 unread messages.' },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'SM', value: 'sm' },
      ],
    },
    { key: 'footer', label: 'Footer', type: 'boolean' },
    { key: 'borderedHeader', label: 'Bordered header', type: 'boolean' },
  ],
  props: [
    { name: 'data-size', type: '"default" | "sm"', default: '"default"', desc: 'sm is a tighter card (spacing + title font shrink).' },
    { name: 'data-border', type: 'boolean', default: NONE, desc: 'On .sheerly-card-header: bottom divider + matching padding.' },
  ],
  render(s) {
    return (
      <Card className="w-85" data-size={s['data-size']}>
        <CardHeader data-border={s.borderedHeader || undefined}>
          <CardTitle>{s.title}</CardTitle>
          <CardDescription>{s.description}</CardDescription>
          <CardAction>
            <Button data-variant="outline" data-size="sm">Manage</Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="text-sm">Manage how you receive updates.</p>
        </CardContent>
        {s.footer && (
          <CardFooter>
            <Button>Save</Button>
          </CardFooter>
        )}
      </Card>
    )
  },
}

const item: Component = {
  slug: 'item',
  name: 'Item',
  description: 'A versatile row for media, title, description and actions, groupable into lists.',
  controls: [
    { key: 'title', label: 'Title', type: 'text', default: 'Security Alert' },
    { key: 'description', label: 'Description', type: 'text', default: 'New login detected from unknown device.' },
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
    {
      key: 'media', label: 'Media', type: 'select', default: 'icon',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Icon', value: 'icon' },
        { label: 'Avatar', value: 'avatar' },
        { label: 'Image', value: 'image' },
      ],
    },
    { key: 'link', label: 'Link row', type: 'boolean' },
    { key: 'header', label: 'Header', type: 'boolean' },
    { key: 'footer', label: 'Footer', type: 'boolean' },
    { key: 'group', label: 'Group (3 rows)', type: 'boolean' },
  ],
  props: [
    { name: 'data-variant', type: '"default" | "outline" | "muted"', default: '"default"', desc: 'Row surface: transparent, bordered, or muted tint.' },
    { name: 'data-size', type: '"default" | "sm" | "xs"', default: '"default"', desc: 'Row density; xs also shrinks the description text and the group gap.' },
    { name: 'data-variant', type: '"default" | "icon" | "image"', default: '"default"', desc: 'On .sheerly-item-media: sizes icons (16px) or the image box (40px; 32px sm, 24px xs).' },
  ],
  render(s) {
    const media =
      s.media === 'icon' ? (
        <ItemMedia data-variant="icon"><InboxIcon /></ItemMedia>
      ) : s.media === 'avatar' ? (
        <ItemMedia>
          <Avatar data-size="lg">
            <AvatarImage src="https://github.com/shadcn.png" alt="" />
          </Avatar>
        </ItemMedia>
      ) : s.media === 'image' ? (
        <ItemMedia data-variant="image">
          <img src="https://avatar.vercel.sh/item.png" alt="" />
        </ItemMedia>
      ) : null

    const actions = (
      <ItemActions>
        {s.link
          ? <ChevronRightIcon width="16" height="16" />
          : <Button data-variant="outline" data-size="sm">Review</Button>}
      </ItemActions>
    )

    const rowContent = (
      <>
        {s.header && (
          <ItemHeader>
            <span className="text-xs font-medium text-(--sheerly-muted-foreground)">ACCOUNT</span>
            <Badge data-variant="secondary">New</Badge>
          </ItemHeader>
        )}
        {media}
        <ItemContent>
          <ItemTitle>{s.title}</ItemTitle>
          <ItemDescription>{s.description}</ItemDescription>
        </ItemContent>
        {actions}
        {s.footer && (
          <ItemFooter>
            <span className="text-xs text-(--sheerly-muted-foreground)">Updated 2h ago</span>
            <Button data-variant="outline" data-size="sm">Save</Button>
          </ItemFooter>
        )}
      </>
    )

    const row = s.link
      ? (
        <Item as="a" href="#" data-variant={s['data-variant']} data-size={s['data-size']}>
          {rowContent}
        </Item>
      )
      : (
        <Item data-variant={s['data-variant']} data-size={s['data-size']}>
          {rowContent}
        </Item>
      )

    if (!s.group) return <div className="w-80">{row}</div>

    return (
      <ItemGroup className="w-80">
        {row}
        <ItemSeparator />
        <Item as="a" data-variant={s['data-variant']} data-size={s['data-size']} href="#">
          <ItemContent>
            <ItemTitle>Visit our documentation</ItemTitle>
            <ItemDescription>Learn how to get started with our components.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <ChevronRightIcon width="16" height="16" />
          </ItemActions>
        </Item>
        <Item data-variant="muted" data-size={s['data-size']}>
          <ItemMedia data-variant="icon"><InboxIcon /></ItemMedia>
          <ItemContent>
            <ItemTitle>Your profile has been verified.</ItemTitle>
          </ItemContent>
        </Item>
      </ItemGroup>
    )
  },
}

const accordion: Component = {
  slug: 'accordion',
  name: 'Accordion',
  description: 'A stack of native details items with exclusive-open behaviour.',
  controls: [
    { key: 'open', label: 'First open', type: 'boolean' },
    { key: 'bordered', label: 'Bordered', type: 'boolean' },
    { key: 'disabled', label: 'Disable an item', type: 'boolean' },
  ],
  props: [
    { name: 'name', type: 'string', default: UNSET, desc: 'Shared name for exclusive open behaviour.' },
    { name: 'open', type: 'boolean', default: NONE, desc: 'Opens the item by default.' },
    { name: 'inert', type: 'boolean', default: NONE, desc: 'Disables pointer and keyboard activation (on the summary).' },
    { name: 'aria-disabled', type: '"true"', default: UNSET, desc: 'Disabled appearance only; use inert to prevent activation.' },
  ],
  render(s) {
    const items = (
      <>
        <Accordion
          name="faq"
          open={s.open}
          onToggle={(e) => { s.open = (e.currentTarget as HTMLDetailsElement).open }}
        >
          <summary>What are your shipping options?</summary>
          <AccordionContent>
            <p>We offer standard, express, and overnight shipping.</p>
          </AccordionContent>
        </Accordion>
        <Accordion name="faq">
          <summary inert={s.disabled} aria-disabled={s.disabled ? 'true' : undefined}>What is your return policy?</summary>
          <AccordionContent>
            <p>We accept returns within 30 days of purchase.</p>
          </AccordionContent>
        </Accordion>
      </>
    )
    return s.bordered
      ? <AccordionGroup className="w-80">{items}</AccordionGroup>
      : <div className="w-80">{items}</div>
  },
}

const empty: Component = {
  slug: 'empty',
  name: 'Empty',
  description: 'An empty state with media, title, description, and actions.',
  controls: [
    { key: 'title', label: 'Title', type: 'text', default: 'No Projects Yet' },
    {
      key: 'description',
      label: 'Description',
      type: 'text',
      default: "You haven't created any projects yet. Get started by creating your first project.",
    },
    {
      key: 'data-variant', label: 'Variant', type: 'select',
      options: [
        { label: 'Default', value: '' },
        { label: 'Outline', value: 'outline' },
      ],
    },
    {
      key: 'media', label: 'Media', type: 'select', default: 'icon',
      options: [
        { label: 'Icon', value: 'icon' },
        { label: 'None', value: 'none' },
      ],
    },
  ],
  props: [
    { name: 'data-variant', type: '"outline"', default: UNSET, desc: 'On .sheerly-empty: shows the 1px dashed border.' },
    { name: 'data-variant="icon"', type: '"icon"', default: UNSET, desc: 'On .sheerly-empty-media: renders a 32px muted icon tile.' },
  ],
  render(s) {
    return (
      <Empty data-variant={s['data-variant']}>
        <EmptyHeader>
          {s.media === 'icon' && (
            <EmptyMedia data-variant="icon"><InboxIcon /></EmptyMedia>
          )}
          <EmptyTitle>{s.title}</EmptyTitle>
          <EmptyDescription>{s.description}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button type="button">Create Project</Button>
          <Button type="button" data-variant="outline">Import Project</Button>
        </EmptyContent>
      </Empty>
    )
  },
}

const dialog: Component = {
  slug: 'dialog',
  name: 'Dialog',
  description: 'A modal dialog built on the native dialog element. Opened via the command/commandfor invoker API.',
  controls: [
    { key: 'title', label: 'Title', type: 'text', default: 'Edit Profile' },
    { key: 'destructive', label: 'Destructive', type: 'boolean' },
  ],
  props: [
    { name: 'command', type: '"show-modal" | "close"', default: NONE, desc: 'Invoker command on the trigger/close button.' },
    { name: 'commandfor', type: 'string', default: NONE, desc: 'id of the dialog the button controls.' },
  ],
  render(s) {
    return (
      <>
        <Button commandfor="$dialog" command="show-modal">{s.title}</Button>
        <Dialog id="$dialog" closedby="any" aria-labelledby="dialog-title" aria-describedby="dialog-description">
          <DialogClose commandfor="$dialog" command="close" aria-label="Close" />
          <DialogHeader>
            <DialogTitle id="dialog-title">{s.title}</DialogTitle>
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
}

const sheet: Component = {
  slug: 'sheet',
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
}

const table: Component = {
  slug: 'table',
  name: 'Table',
  description: 'A semantic data table with an optional scroll container.',
  controls: [{ key: 'footer', label: 'Total row', type: 'boolean' }],
  props: [
    { name: 'data-state', type: '"selected"', default: UNSET, desc: 'On a tr to highlight it.' },
  ],
  render(s) {
    return (
      <TableContainer className="max-w-130" tabIndex={0} role="region" aria-labelledby="demo-table-caption">
        <Table>
          <caption id="demo-table-caption">Recent invoices</caption>
          <thead>
            <tr>
              <th scope="col">Invoice</th>
              <th scope="col">Status</th>
              <th scope="col" className="text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-medium">INV001</td>
              <td>Paid</td>
              <td className="text-right">$250.00</td>
            </tr>
            <tr>
              <td className="font-medium">INV002</td>
              <td>Pending</td>
              <td className="text-right">$150.00</td>
            </tr>
          </tbody>
          {s.footer && (
            <tfoot>
              <tr>
                <td colSpan={2}>Total</td>
                <td className="text-right font-medium">$400.00</td>
              </tr>
            </tfoot>
          )}
        </Table>
      </TableContainer>
    )
  },
}

const skeleton: Component = {
  slug: 'skeleton',
  name: 'Skeleton',
  description: 'A pulsing placeholder for loading content.',
  controls: [
    {
      key: 'shape', label: 'Shape', type: 'select', default: 'card',
      options: [
        { label: 'Card', value: 'card' },
        { label: 'Line', value: 'line' },
        { label: 'Circle', value: 'circle' },
      ],
    },
  ],
  props: [{ name: 'style', type: 'Inline', default: NONE, desc: 'Set width / height / border-radius inline.' }],
  render(s) {
    if (s.shape === 'line') return <Skeleton className="h-[14px] w-[240px]" />
    if (s.shape === 'circle') return <Skeleton className="h-12 w-12 rounded-full" />
    return (
      <div className="flex items-center gap-4">
        <Skeleton className="h-10 w-10 rounded-full" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-[14px] w-[200px]" />
          <Skeleton className="h-[14px] w-[140px]" />
        </div>
      </div>
    )
  },
}

const scrollbar: Component = {
  slug: 'scrollbar',
  name: 'Scrollbar',
  description: 'A scroll container with a thin, theme-tinted scrollbar (matching the select picker).',
  controls: [
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'vertical',
      options: [
        { label: 'Vertical', value: 'vertical' },
        { label: 'Horizontal', value: 'horizontal' },
      ],
    },
  ],
  props: [
    { name: 'data-orientation', type: '"vertical" | "horizontal"', default: '"vertical"', desc: 'Applies the matching overflow (vertical/horizontal) so the class is enough.' },
    { name: 'style', type: 'Inline', default: NONE, desc: 'Set max-height / max-width (and overflow if not using data-orientation) inline.' },
  ],
  render(s) {
    const horizontal = s['data-orientation'] === 'horizontal'
    if (horizontal) {
      return (
        <Scrollbar
          className="w-70 rounded-lg border border-(--sheerly-border) p-3"
          data-orientation="horizontal"
        >
          <div className="flex gap-3">
            {Array.from({ length: 12 }, (_, i) => (
              <div
                key={i}
                className="flex h-16 w-24 shrink-0 items-center justify-center rounded-md bg-(--sheerly-muted) text-sm"
              >
                Item {i + 1}
              </div>
            ))}
          </div>
        </Scrollbar>
      )
    }
    return (
      <Scrollbar
        className="w-70 max-h-40 rounded-lg border border-(--sheerly-border) p-3"
        data-orientation="vertical"
      >
        <div className="flex flex-col gap-2 text-sm">
          {Array.from({ length: 16 }, (_, i) => (
            <div key={i} className="rounded-md bg-(--sheerly-muted) px-3 py-2">
              Row {i + 1}
            </div>
          ))}
        </div>
      </Scrollbar>
    )
  },
}

const radio: Component = {
  slug: 'radio',
  name: 'Radio',
  description: 'A group of mutually-exclusive radio buttons.',
  controls: [
    {
      key: 'value', label: 'Selected', type: 'select', default: 'free',
      options: [
        { label: 'Free', value: 'free' },
        { label: 'Pro', value: 'pro' },
        { label: 'Enterprise', value: 'ent' },
      ],
    },
    { key: 'disabled', label: 'Disable last', type: 'boolean' },
  ],
  props: [
    { name: 'name', type: 'string', default: UNSET, desc: 'Shared name groups the radios.' },
    { name: 'checked', type: 'boolean', default: NONE, desc: 'Selected option.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables an option.' },
  ],
  render(s) {
    const selected = s.value || 'free'
    const opts: [string, string][] = [['free', 'Free'], ['pro', 'Pro'], ['ent', 'Enterprise']]
    return (
      <RadioGroup>
        {opts.map(([id, txt]) => (
          <div className="flex items-center gap-2" key={id}>
            <Radio
              name="plan"
              id={id}
              value={id}
              checked={selected === id}
              onChange={() => { s.value = id }}
              disabled={id === 'ent' && s.disabled}
            />
            <Label htmlFor={id}>{txt}</Label>
          </div>
        ))}
      </RadioGroup>
    )
  },
}

const pagination: Component = {
  slug: 'pagination',
  name: 'Pagination',
  description: 'Page navigation with previous / next links; pages omitted from the row sit behind an ellipsis menu (a decorative span by default; pass as="button" to expose it).',
  controls: [
    { key: 'page', label: 'Current page', type: 'text', default: '2' },
    { key: 'pages', label: 'Max pages', type: 'text', default: '5' },
    { key: 'icons-only', label: 'Icons only', type: 'boolean' },
  ],
  props: [
    { name: 'aria-current', type: '"page"', default: UNSET, desc: 'Marks the active page link.' },
    { name: 'data-role', type: '"previous" | "next"', default: UNSET, desc: 'Adds the leading/trailing chevron on prev/next links.' },
    { name: 'aria-disabled', type: '"true"', default: UNSET, desc: 'Disables a link (e.g. at the first/last page).' },
  ],
  render(s) {
    const total = Math.max(1, Number.parseInt(s.pages ?? '5', 10) || 5)
    const rawPage = Number.parseInt(s.page ?? '2', 10)
    const page = Number.isFinite(rawPage) ? Math.min(Math.max(1, rawPage), total) : 2
    const iconsOnly = s['icons-only']
    const head = [1, 2, 3].filter((n) => n <= total)
    const hidden = Array.from({ length: Math.max(0, total - head.length - 1) }, (_, i) => i + head.length + 1)
    const last = total > head.length ? total : null
    return (
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href="#"
              text={iconsOnly ? '' : undefined}
              aria-disabled={page <= 1 ? 'true' : undefined}
              onClick={(e) => { e.preventDefault(); if (page > 1) s.page = String(page - 1) }}
            />
          </PaginationItem>
          {!iconsOnly && head.filter((n) => n <= total).map((n) => (
            <PaginationItem key={n}>
              <PaginationLink
                href="#"
                isActive={n === page}
                onClick={(e) => { e.preventDefault(); s.page = String(n) }}
              >
                {n}
              </PaginationLink>
            </PaginationItem>
          ))}
          {!iconsOnly && hidden.length > 0 && (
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
                      onClick={() => { s.page = String(n) }}
                    >
                      {n}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </PaginationItem>
          )}
          {!iconsOnly && last !== null && (
            <PaginationItem>
              <PaginationLink
                href="#"
                isActive={page === last}
                onClick={(e) => { e.preventDefault(); s.page = String(last) }}
              >
                {last}
              </PaginationLink>
            </PaginationItem>
          )}
          <PaginationItem>
            <PaginationNext
              href="#"
              text={iconsOnly ? '' : undefined}
              aria-disabled={page >= total ? 'true' : undefined}
              onClick={(e) => { e.preventDefault(); if (page < total) s.page = String(page + 1) }}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    )
  },
}

const breadcrumb: Component = {
  slug: 'breadcrumb',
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
    { key: 'ellipsis', label: 'Collapsed (ellipsis)', type: 'boolean' },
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
          {s.ellipsis && (
            <>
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
            </>
          )}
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
}

const toggle: Component = {
  slug: 'toggle',
  name: 'Toggle',
  description: 'A two-state (on / off) button. State lives in a nested checkbox, so it toggles with no JS — the label reflects :checked via :has(:checked).',
  controls: [
    { key: 'label', label: 'Label', type: 'text', default: 'Italic' },
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Outline', value: 'outline' },
      ],
    },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'SM', value: 'sm' },
        { label: 'Default', value: 'default' },
        { label: 'LG', value: 'lg' },
      ],
    },
    { key: 'icon', label: 'Leading icon', type: 'boolean' },
    { key: 'checked', label: 'Pressed', type: 'boolean' },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'data-variant', type: '"default" | "outline"', default: '"default"', desc: 'Visual style.' },
    { name: 'data-size', type: '"sm" | "default" | "lg"', default: '"default"', desc: 'sm (28px), default (32px), lg (36px).' },
    { name: 'checked', type: 'boolean', default: NONE, desc: 'Pressed state — on the nested <input type="checkbox">.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'Disables the toggle.' },
  ],
  render(s) {
    return (
      <div focusgroup="toolbar wrap" aria-label="Text formatting" className="flex gap-2">
        <Toggle
          data-variant={s['data-variant']}
          data-size={s['data-size']}
          pressed={s.checked}
          onPressedChange={(pressed) => { s.checked = pressed }}
          disabled={s.disabled}
        >
          {s.icon && <ItalicIcon data-icon="inline-start" />}
          {s.label}
        </Toggle>
        <Toggle data-variant={s['data-variant']} data-size={s['data-size']}>
          Bold
        </Toggle>
        <Toggle data-variant={s['data-variant']} data-size={s['data-size']}>
          Underline
        </Toggle>
      </div>
    )
  },
}

const typography: Component = {
  slug: 'typography',
  name: 'Typography',
  description: 'A prose wrapper that styles semantic headings, paragraphs, links, lists, code, and tables with one .sheerly-typography class.',
  controls: [
    { key: 'title', label: 'Title', type: 'text', default: 'The Joke Tax' },
    { key: 'lead', label: 'Lead text', type: 'text', default: 'Once upon a time, in a far-off land, there was a very lazy king.' },
  ],
  props: [
    { name: 'data-variant', type: '"lead" | "large" | "muted"', default: UNSET, desc: 'Optional text emphasis on a child element (lead / large / muted).' },
  ],
  render(s) {
    return (
      <Typography>
        <h1>{s.title}</h1>
        <p data-variant="lead">{s.lead}</p>
        <h2>The King's Plan</h2>
        <p>
          The king thought long and hard, and finally came up with{' '}
          <a href="#">a brilliant plan</a>: he would tax the jokes in the kingdom.
        </p>
        <blockquote>
          "After all," he said, "everyone enjoys a good joke, so it's only fair
          that they should pay for the privilege."
        </blockquote>
        <h3>The Joke Tax</h3>
        <p>The king's subjects were not amused. They grumbled and complained:</p>
        <ul>
          <li>1st level of puns: 5 gold coins</li>
          <li>2nd level of jokes: 10 gold coins</li>
          <li>3rd level of one-liners: 20 gold coins</li>
        </ul>
        <p>
          People stopped telling jokes. Try some <code>@sheerly/typography</code>{' '}
          instead.
        </p>
        <table>
          <thead>
            <tr>
              <th>King's Treasury</th>
              <th>People's happiness</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Empty</td>
              <td>Overflowing</td>
            </tr>
            <tr>
              <td>Full</td>
              <td>Ecstatic</td>
            </tr>
          </tbody>
        </table>
        <p data-variant="muted">The moral: never underestimate a good laugh.</p>
      </Typography>
    )
  },
}

const collapsible: Component = {
  slug: 'collapsible',
  name: 'Collapsible',
  description: 'A single expand/collapse panel on native details/summary — behavior only; trigger and content styling are up to you (for a styled version, see Accordion).',
  controls: [
    { key: 'trigger', label: 'Trigger', type: 'text', default: 'Can I use this in my project?' },
    {
      key: 'content',
      label: 'Content',
      type: 'text',
      default: 'Yes. Free to use for personal and commercial projects. No attribution required.',
    },
    { key: 'open', label: 'Open', type: 'boolean' },
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'open', type: 'boolean', default: NONE, desc: 'Opens the panel by default.' },
    { name: 'inert', type: 'boolean', default: NONE, desc: 'Disables pointer and keyboard activation (on the summary).' },
    { name: 'aria-disabled', type: '"true"', default: UNSET, desc: 'Disabled appearance only; use inert to prevent activation.' },
  ],
  render(s) {
    return (
      <Collapsible
        className="w-80"
        open={s.open}
        onToggle={(e) => { s.open = (e.currentTarget as HTMLDetailsElement).open }}
      >
        <CollapsibleTrigger className="flex items-center justify-between gap-4 py-2.5 text-sm font-medium" inert={s.disabled} aria-disabled={s.disabled ? 'true' : undefined}>
          {s.trigger}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 text-(--sheerly-muted-foreground)"><path d="m7 15 5 5 5-5" /><path d="m7 9 5-5 5 5" /></svg>
        </CollapsibleTrigger>
        <CollapsibleContent className="text-sm text-(--sheerly-muted-foreground)">
          <p>{s.content}</p>
        </CollapsibleContent>
      </Collapsible>
    )
  },
}

const field: Component = {
  slug: 'field',
  name: 'Field',
  description:
    'A composable form field: label, control, description, and error text — vertical, horizontal, or responsive.',
  controls: [
    { key: 'label', label: 'Label', type: 'text', default: 'Email' },
    { key: 'description', label: 'Description', type: 'text', default: 'We’ll never share your email.' },
    { key: 'error', label: 'Error text', type: 'text', default: 'Enter a valid email address.' },
    { key: 'value', label: 'Value', type: 'text' },
    {
      key: 'data-orientation', label: 'Orientation', type: 'select',
      options: [
        { label: 'Vertical', value: '' },
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Responsive', value: 'responsive' },
      ],
    },
    ariaInvalidControl,
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'data-orientation', type: '"horizontal" | "responsive"', default: UNSET, desc: 'On .sheerly-field. Vertical is the default; responsive turns horizontal once the field group is ≥ 28rem wide.' },
    { name: 'data-invalid', type: '"true"', default: UNSET, desc: 'On .sheerly-field: tints the label destructive.' },
    { name: 'data-disabled', type: '"true"', default: UNSET, desc: 'On .sheerly-field: mutes the label and title.' },
    { name: 'aria-invalid', type: '"true" | "false"', default: UNSET, desc: 'On the control: error ring; also tints the field label.' },
    { name: 'role', type: '"group" | "alert"', default: UNSET, desc: '"group" on .sheerly-field, "alert" on .sheerly-field-error; the React wrappers set both for you.' },
    { name: 'data-variant', type: '"label"', default: UNSET, desc: 'On .sheerly-field-legend: shrinks the legend to label size.' },
  ],
  render(s) {
    const invalid = s['aria-invalid'] === 'true'
    // Horizontal and responsive share the content-column structure
    const sideBySide = s['data-orientation'] === 'horizontal' || s['data-orientation'] === 'responsive'
    // Responsive flips at a 28rem container — give it the full canvas width
    const responsive = s['data-orientation'] === 'responsive'
    const control = (
      <Input
        id="field-demo"
        type="email"
        value={s.value ?? ''}
        onChange={(e) => { s.value = e.target.value }}
        placeholder="m@example.com"
        aria-invalid={s['aria-invalid']}
        disabled={s.disabled}
      />
    )
    return (
      <FieldGroup className={responsive ? 'w-full' : 'w-70'}>
        <Field
          data-orientation={s['data-orientation']}
          data-invalid={invalid ? 'true' : undefined}
        >
          {sideBySide ? (
            <>
              <FieldContent>
                <FieldLabel htmlFor="field-demo">{s.label}</FieldLabel>
                <FieldDescription>{s.description}</FieldDescription>
              </FieldContent>
              {control}
            </>
          ) : (
            <>
              <FieldLabel htmlFor="field-demo">{s.label}</FieldLabel>
              {control}
              <FieldDescription>{s.description}</FieldDescription>
            </>
          )}
          {invalid && <FieldError>{s.error}</FieldError>}
        </Field>
        <FieldSeparator>Notifications</FieldSeparator>
        <FieldSet>
          <FieldLegend data-variant="label">Email preferences</FieldLegend>
          <Field data-orientation="horizontal">
            <Checkbox id="field-demo-updates" defaultChecked />
            <FieldContent>
              <FieldLabel htmlFor="field-demo-updates">Product updates</FieldLabel>
              <FieldDescription>New features and fixes.</FieldDescription>
            </FieldContent>
          </Field>
          <Field>
            <FieldTitle>Digest frequency</FieldTitle>
            <RadioGroup>
              <label className="flex items-center gap-2 text-sm">
                <Radio name="field-demo-digest" defaultChecked />Daily
              </label>
              <label className="flex items-center gap-2 text-sm">
                <Radio name="field-demo-digest" />Weekly
              </label>
            </RadioGroup>
          </Field>
        </FieldSet>
      </FieldGroup>
    )
  },
}

const toggleGroup: Component = {
  slug: 'toggle-group',
  name: 'Toggle Group',
  description:
    'A row (or column) of two-state toggle items. Single mode uses radios sharing one name (exclusivity is native); multiple mode uses checkboxes. data-spacing="0" fuses items into a connected bar.',
  controls: [
    {
      key: 'mode', label: 'Mode', type: 'select', default: 'multiple',
      options: [
        { label: 'Multiple (checkboxes)', value: 'multiple' },
        { label: 'Single (radios)', value: 'single' },
      ],
    },
    {
      key: 'data-variant', label: 'Variant', type: 'select', default: 'outline',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Outline', value: 'outline' },
      ],
    },
    {
      key: 'data-size', label: 'Size', type: 'select', default: 'default',
      options: [
        { label: 'SM', value: 'sm' },
        { label: 'Default', value: 'default' },
        { label: 'LG', value: 'lg' },
      ],
    },
    {
      key: 'data-spacing', label: 'Spacing', type: 'select', default: '2',
      options: [
        { label: '2 (default)', value: '2' },
        { label: '1', value: '1' },
        { label: '0 (connected)', value: '0' },
      ],
    },
    {
      key: 'data-orientation', label: 'Orientation', type: 'select', default: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical', value: 'vertical' },
      ],
    },
    { key: 'bold', label: 'Bold pressed (multiple)', type: 'boolean' },
    { key: 'italic', label: 'Italic pressed (multiple)', type: 'boolean' },
    { key: 'underline', label: 'Underline pressed (multiple)', type: 'boolean' },
    {
      key: 'selected', label: 'Selected (single)', type: 'select', default: 'center',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
        { label: 'Right', value: 'right' },
      ],
    },
    { key: 'disabled', label: 'Middle item disabled', type: 'boolean' },
  ],
  props: [
    { name: 'data-variant', type: '"default" | "outline"', default: '"default"', desc: 'Item style; set on the group (flows to items).' },
    { name: 'data-size', type: '"sm" | "default" | "lg"', default: '"default"', desc: 'Item size — sm (28px), default (32px), lg (36px); on the group or per item.' },
    { name: 'data-spacing', type: 'number', default: '2', desc: 'Item gap in --sheerly-spacing units; 0 fuses items into a connected bar (merged borders, outer radii only).' },
    { name: 'data-orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', desc: 'Stacking direction (on the group).' },
    { name: 'name', type: 'string', default: UNSET, desc: 'Shared name on the radio inputs — gives single-select exclusivity.' },
    { name: 'checked', type: 'boolean', default: NONE, desc: 'Pressed state — on each item’s nested radio/checkbox input.' },
    { name: 'aria-pressed', type: '"true"', default: UNSET, desc: 'Pressed alias of :checked.' },
    { name: 'disabled', type: 'boolean', default: NONE, desc: 'On the nested input; disables the item. aria-disabled on the label only changes its appearance.' },
    { name: 'aria-invalid', type: '"true"', default: UNSET, desc: 'Destructive border + ring on the item.' },
    { name: 'data-icon', type: '"inline-start" | "inline-end"', default: UNSET, desc: 'On an svg child: tightens the padding on that side.' },
  ],
  render(s) {
    if (s.mode === 'single') {
      return (
        <ToggleGroup
          aria-label="Text alignment"
          data-variant={s['data-variant']}
          data-size={s['data-size']}
          data-spacing={s['data-spacing']}
          data-orientation={s['data-orientation']}
        >
          {(['left', 'center', 'right'] as const).map((v, i) => (
            <ToggleGroupItem key={v}>
              <input
                type="radio"
                name="tg-align"
                value={v}
                checked={s.selected === v}
                onChange={() => { s.selected = v }}
                disabled={s.disabled && i === 1}
              />
              {v[0].toUpperCase() + v.slice(1)}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      )
    }
    return (
      <ToggleGroup
        aria-label="Text formatting"
        data-variant={s['data-variant']}
        data-size={s['data-size']}
        data-spacing={s['data-spacing']}
        data-orientation={s['data-orientation']}
      >
        <ToggleGroupItem aria-label="Toggle bold">
          <input
            type="checkbox"
            value="bold"
            checked={s.bold}
            onChange={(e) => { s.bold = e.target.checked }}
          />
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" /><path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" /></svg>
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Toggle italic">
          <input
            type="checkbox"
            value="italic"
            checked={s.italic}
            onChange={(e) => { s.italic = e.target.checked }}
            disabled={s.disabled}
          />
          <ItalicIcon />
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Toggle underline">
          <input
            type="checkbox"
            value="underline"
            checked={s.underline}
            onChange={(e) => { s.underline = e.target.checked }}
          />
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 4v6a6 6 0 0 0 12 0V4" /><line x1="4" x2="20" y1="20" y2="20" /></svg>
        </ToggleGroupItem>
      </ToggleGroup>
    )
  },
}

const inputGroup: Component = {
  slug: 'input-group',
  name: 'Input Group',
  description:
    'A bare input or textarea framed by addons — text, icons, kbd or buttons — on any side. The group owns the border and focus ring.',
  controls: [
    { key: 'value', label: 'Value', type: 'text', default: '' },
    { key: 'placeholder', label: 'Placeholder', type: 'text', default: 'example.com' },
    {
      key: 'data-align', label: 'Text addon align', type: 'select', default: 'inline-start',
      options: [
        { label: 'Inline start', value: 'inline-start' },
        { label: 'Inline end', value: 'inline-end' },
        { label: 'Block start', value: 'block-start' },
        { label: 'Block end', value: 'block-end' },
      ],
    },
    ariaInvalidControl,
    { key: 'disabled', label: 'Disabled', type: 'boolean' },
  ],
  props: [
    { name: 'data-align', type: '"inline-start" | "inline-end" | "block-start" | "block-end"', default: '"inline-start"', desc: 'Addon placement (on .sheerly-input-group-addon); block aligns stack the group into a column.' },
    { name: 'aria-invalid', type: '"true" | "false"', default: UNSET, desc: 'On the group (or a descendant): destructive border + ring.' },
    { name: 'data-disabled', type: '"true"', default: NONE, desc: 'On the group: dims and freezes it; a :disabled descendant does the same.' },
    { name: 'role', type: '"group"', default: UNSET, desc: 'On the group and addons; the React wrappers set it for you.' },
  ],
  render(s) {
    return (
      <div className="flex flex-col gap-6">
        <InputGroup className="w-75" aria-invalid={s['aria-invalid']}>
          <InputGroupInput
            aria-label="Website URL"
            type="text"
            value={s.value ?? ''}
            onChange={(e) => { s.value = e.target.value }}
            placeholder={s.placeholder}
            disabled={s.disabled}
          />
          <InputGroupAddon data-align={s['data-align']}>
            <InputGroupText>https://</InputGroupText>
          </InputGroupAddon>
          <InputGroupAddon data-align="inline-end">
            <InputGroupButton type="button">Go</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup className="w-75">
          <InputGroupTextarea defaultValue="Sheerly makes forms easy." aria-label="Comment" />
          <InputGroupAddon data-align="block-end">
            <InputGroupText>Markdown supported</InputGroupText>
            <Kbd className="ml-auto">⌘↵</Kbd>
          </InputGroupAddon>
        </InputGroup>
      </div>
    )
  },
}

const sidebar: Component = {
  slug: 'sidebar',
  name: 'Sidebar',
  description:
    'An app-shell nav panel — header, scrollable groups of menu rows, footer — that collapses to a 3rem icon rail via a hidden checkbox, no JS.',
  controls: [
    { key: 'collapsed', label: 'Collapsed (icon rail)', type: 'boolean' },
    {
      key: 'data-size', label: 'Menu button size', type: 'select', default: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'SM', value: 'sm' },
        { label: 'LG', value: 'lg' },
      ],
    },
  ],
  props: [
    { name: 'checked', type: 'boolean', default: NONE, desc: 'On .sheerly-sidebar-toggle-state: collapses the panel to the icon rail.' },
    { name: 'data-side', type: '"left" | "right"', default: '"left"', desc: 'Panel border edge; right also expects the panel after the inset in DOM.' },
    { name: 'data-size', type: '"sm" | "default" | "lg"', default: '"default"', desc: 'On .sheerly-sidebar-menu-button: row height 28 / 32 / 48px.' },
    { name: 'data-variant', type: '"outline"', default: UNSET, desc: 'On .sheerly-sidebar-menu-button: bordered surface.' },
    { name: 'aria-current', type: '"page"', default: UNSET, desc: 'Marks the active menu row (data-active is the alias).' },
    { name: 'data-size', type: '"md" | "sm"', default: '"md"', desc: 'On .sheerly-sidebar-menu-sub-button: sub-row text size.' },
    { name: 'data-show-on-hover', type: 'boolean', default: NONE, desc: 'On .sheerly-sidebar-menu-action: reveals the action on row hover/focus only.' },
  ],
  render(s) {
    const size = s['data-size'] === 'default' ? undefined : s['data-size']
    return (
      <SidebarWrapper
        style={{
          minHeight: 0,
          height: 460,
          overflow: 'hidden',
          border: '1px solid var(--sheerly-border)',
          borderRadius: 'var(--sheerly-radius-lg)',
        }}
      >
        <SidebarToggleState
          id="sidebar-demo"
          checked={s.collapsed}
          onChange={(e) => { s.collapsed = e.target.checked }}
        />
        <Sidebar style={{ height: '100%' }}>
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton data-size="lg" href="#">
                  <InboxIcon />
                  <span>Acme Inc</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Platform</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton data-size={size} href="#" aria-current="page">
                      <InboxIcon />
                      <span>Playground</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton data-size={size} href="#">
                      <InboxIcon />
                      <span>Models</span>
                    </SidebarMenuButton>
                    <SidebarMenuBadge>6</SidebarMenuBadge>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton data-size={size} href="#">
                      <InboxIcon />
                      <span>Documentation</span>
                    </SidebarMenuButton>
                    <SidebarMenuAction data-show-on-hover aria-label="More" />
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton data-size={size} href="#">
                      <InboxIcon />
                      <span>Settings</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarSeparator />
            <SidebarGroup>
              <SidebarGroupLabel>Projects</SidebarGroupLabel>
              <SidebarGroupAction aria-label="Add project" />
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton data-size={size} href="#">
                      <InboxIcon />
                      <span>Design system</span>
                    </SidebarMenuButton>
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton href="#">Components</SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton href="#">Tokens</SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton data-size={size} href="#">
                  <InboxIcon />
                  <span>Account</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'calc(var(--sheerly-spacing) * 2)',
              padding: 'calc(var(--sheerly-spacing) * 2)',
              borderBottom: '1px solid var(--sheerly-border)',
            }}
          >
            <SidebarTrigger htmlFor="sidebar-demo" aria-label="Toggle sidebar" />
            <span style={{ fontSize: 14, fontWeight: 500 }}>Playground</span>
          </div>
          <div style={{ padding: 'calc(var(--sheerly-spacing) * 3)', fontSize: 12, color: 'var(--sheerly-muted-foreground)' }}>
            Main content. Toggle the icon rail with the panel button above.
          </div>
        </SidebarInset>
      </SidebarWrapper>
    )
  },
}

const alertDialog: Component = {
  slug: 'alert-dialog',
  name: 'Alert Dialog',
  description:
    'A modal confirmation that ignores Esc and outside clicks (closedby="none") — it closes only via its action/cancel buttons. Opened via the command/commandfor invoker API.',
  controls: [
    { key: 'title', label: 'Title', type: 'text', default: 'Are you absolutely sure?' },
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
            <AlertDialogTitle id="alert-dialog-title">{s.title}</AlertDialogTitle>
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
}

const command: Component = {
  slug: 'command',
  name: 'Command',
  description:
    'A command palette: a search input over grouped, scrollable items. Static markup only — filtering is consumer-side: toggle hidden on items (a group with no visible items hides itself) and show the -empty part when nothing matches.',
  controls: [
    { key: 'query', label: 'Query (filters live)', type: 'text', default: '' },
    { key: 'checked', label: 'Checked item', type: 'boolean' },
    { key: 'disabled', label: 'Disable an item', type: 'boolean' },
  ],
  props: [
    { name: 'hidden', type: 'boolean', default: NONE, desc: 'On items you filter out; a group whose items are all hidden hides itself. Also toggles .sheerly-command-empty.' },
    { name: 'data-selected', type: '"true"', default: UNSET, desc: 'Selected item surface (alias aria-selected="true"); :hover / :focus-visible match it.' },
    { name: 'data-checked', type: '"true"', default: UNSET, desc: 'Trailing check glyph (alias aria-checked="true"); suppressed when the item has a shortcut.' },
    { name: 'aria-disabled', type: '"true"', default: UNSET, desc: 'Disables an item (alias of disabled / data-disabled="true").' },
    { name: 'closedby', type: '"any"', default: UNSET, desc: 'On the dialog: Esc + backdrop-click close.' },
  ],
  render(s) {
    const q = String(s.query || '').trim().toLowerCase()
    const show = (label: string) => !q || label.toLowerCase().includes(q)
    const suggestions = ['Calendar', 'Search Emoji', 'Calculator']
    const settings = [
      { label: 'Profile', shortcut: '⌘P' },
      { label: 'Billing', shortcut: '⌘B' },
      { label: 'Settings', shortcut: '⌘S' },
    ]
    const visSugg = suggestions.filter(show)
    const visSet = settings.filter((i) => show(i.label))
    return (
      <>
        <Button data-variant="outline" commandfor="$command" command="show-modal">Open command palette</Button>
        <CommandDialog id="$command" closedby="any" aria-label="Command palette">
          <Command>
            <CommandInput
              placeholder="Type a command or search…"
              value={s.query}
              onChange={(e) => { s.query = e.target.value }}
            />
            <CommandList>
              <CommandEmpty hidden={visSugg.length + visSet.length > 0}>
                No results found.
              </CommandEmpty>
              <CommandGroup>
                <CommandGroupHeading>Suggestions</CommandGroupHeading>
                {suggestions.map((label, i) => (
                  <CommandItem
                    key={label}
                    hidden={!show(label)}
                    data-selected={i === 0 || undefined}
                    data-checked={label === 'Calendar' && s.checked ? true : undefined}
                  >
                    {label}
                  </CommandItem>
                ))}
              </CommandGroup>
              {visSugg.length > 0 && visSet.length > 0 && <CommandSeparator />}
              <CommandGroup>
                <CommandGroupHeading>Settings</CommandGroupHeading>
                {settings.map((i) => (
                  <CommandItem
                    key={i.label}
                    hidden={!show(i.label)}
                    aria-disabled={i.label === 'Settings' && s.disabled ? 'true' : undefined}
                  >
                    {i.label}
                    <CommandShortcut>{i.shortcut}</CommandShortcut>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
      </>
    )
  },
}

export {
  button, buttonGroup, badge, alert, card, item, empty, checkbox, dialog, alertDialog, dropdownMenu, command, accordion, collapsible,
  separator, input, inputGroup, label, field,
  kbd, progress, radio, scrollbar, select, skeleton, slider, spinner, switchComp, table,
  tabs, textarea, tooltip, avatar, popover, hoverCard, sheet, sidebar, pagination, breadcrumb, toggle, toggleGroup,
  carousel, scroller, typography,
}
