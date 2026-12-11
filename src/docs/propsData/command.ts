import type { PropItem } from '../../components/ui/PropsTable'

export const commandPropsData: PropItem[] = [
  {
    name: 'size',
    type: 'LithosSize',
    typeDefinition: "type LithosSize = 'sm' | 'md' | 'lg'",
    defaultValue: "'md'",
    description: 'Scale density for the command palette.',
  },
  {
    name: 'value',
    type: 'string',
    description: 'Controlled search query value.',
  },
  {
    name: 'defaultValue',
    type: 'string',
    defaultValue: "''",
    description: 'Initial search query value when uncontrolled.',
  },
  {
    name: 'onValueChange',
    type: '(value: string) => void',
    description: 'Callback triggered whenever the search query value changes.',
  },
  {
    name: 'filter',
    type: '(value: string, search: string, keywords?: string[]) => boolean',
    description: 'Custom filtering predicate to override standard substring matching.',
  },
  {
    name: 'requireSearch',
    type: 'boolean',
    defaultValue: 'false',
    description: 'If true, items are completely hidden until a search query is entered.',
  },
  {
    name: 'className',
    type: 'LithosClass',
    description: 'Additional CSS classes applied to the root container.',
  },
  {
    name: 'children',
    type: 'ReactNode',
    description: 'Command components composed together (CommandInput, CommandList, etc.).',
  },
]

export const commandInputPropsData: PropItem[] = [
  {
    name: 'placeholder',
    type: 'string',
    defaultValue: "'Type a command or search...'",
    description: 'Placeholder string for the search input.',
  },
  {
    name: 'value',
    type: 'string',
    description: 'Controlled input string value.',
  },
  {
    name: 'onValueChange',
    type: '(value: string) => void',
    description: 'Callback fired on every input character mutation.',
  },
  {
    name: 'icon',
    type: 'ReactNode',
    description: 'Custom search prefix icon, defaults to IconSearch.',
  },
  {
    name: 'clearable',
    type: 'boolean',
    defaultValue: 'true',
    description: 'Displays a quick clear button (IconClose) when query text is typed.',
  },
  {
    name: 'className',
    type: 'LithosClass',
    description: 'Additional CSS classes for the input field.',
  },
]

export const commandItemPropsData: PropItem[] = [
  {
    name: 'value',
    type: 'string',
    description: 'Unique text value for the item used for search matching and onSelect.',
  },
  {
    name: 'keywords',
    type: 'string[]',
    description: 'Supplemental search terms for fuzzy/keyword matching.',
  },
  {
    name: 'disabled',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Prevents selection and skips this item in keyboard navigation.',
  },
  {
    name: 'onSelect',
    type: '(value: string) => void',
    description: 'Callback fired when the item is activated via click, Enter, or Space.',
  },
  {
    name: 'className',
    type: 'LithosClass',
    description: 'Additional CSS classes applied to the item.',
  },
  {
    name: 'children',
    type: 'ReactNode',
    required: true,
    description: 'Item content, icon, label, and CommandShortcut.',
  },
]

export const commandGroupPropsData: PropItem[] = [
  {
    name: 'heading',
    type: 'ReactNode',
    description: 'Group label heading shown above child items.',
  },
  {
    name: 'className',
    type: 'LithosClass',
    description: 'Additional CSS classes for the group wrapper.',
  },
  {
    name: 'children',
    type: 'ReactNode',
    required: true,
    description: 'CommandItem and CommandSeparator elements inside this group.',
  },
]

export const commandDialogPropsData: PropItem[] = [
  {
    name: 'open',
    type: 'boolean',
    required: false,
    description: 'Controls visibility of the command palette modal dialog.',
  },
  {
    name: 'defaultOpen',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Initial visibility state when uncontrolled.',
  },
  {
    name: 'onOpenChange',
    type: '(open: boolean) => void',
    required: false,
    description: 'Callback invoked when open state changes (Escape, backdrop click).',
  },
  {
    name: 'className',
    type: 'LithosClass',
    description: 'Additional CSS classes applied to the modal dialog shell.',
  },
  {
    name: 'children',
    type: 'ReactNode',
    required: true,
    description: 'Typically a Command root composed with input and list.',
  },
]

export const commandFooterPropsData: PropItem[] = [
  {
    name: 'showNavigationHints',
    type: 'boolean',
    defaultValue: 'true',
    description: 'Renders mechanical keyboard navigation hints (↑↓ Navigate, ↵ Select, Esc Close).',
  },
  {
    name: 'showItemCount',
    type: 'boolean',
    defaultValue: 'true',
    description: 'Displays the live count of currently visible/filtered command items.',
  },
  {
    name: 'className',
    type: 'LithosClass',
    description: 'Additional CSS classes for the footer bar.',
  },
  {
    name: 'children',
    type: 'ReactNode',
    description: 'Custom footer content to replace or supplement default hints.',
  },
]
