import type { PropItem } from '../../components/ui/PropsTable'

export const popoverPropsData: PropItem[] = [
  {
    name: 'defaultOpen',
    type: 'boolean',
    defaultValue: 'false',
    description: 'The initial open state of the popover in uncontrolled mode.',
  },
  {
    name: 'size',
    type: 'LithosSize',
    typeDefinition: "type LithosSize = 'sm' | 'md' | 'lg'",
    defaultValue: "'md'",
    description: 'Scale density for the popover panel.',
  },
  {
    name: 'variant',
    type: 'PopoverVariant',
    typeDefinition: "type PopoverVariant = 'solid' | 'outlined'",
    defaultValue: "'outlined'",
    description: 'Structural surface shell variant.',
  },
  {
    name: 'trigger',
    type: 'ReactNode',
    description: 'Shorthand trigger element for turnkey rendering without PopoverTrigger.',
  },
  {
    name: 'placement',
    type: 'Placement',
    defaultValue: '"bottom-start"',
    description:
      'The preferred placement of the popover relative to the trigger. (e.g., top, bottom, left-end, right-start)',
  },
  {
    name: 'modal',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Whether the popover acts as a modal, trapping focus inside and preventing outside interaction.',
  },
  {
    name: 'open',
    type: 'boolean',
    description: 'The controlled open state of the popover. Must be used with onOpenChange.',
  },
  {
    name: 'onOpenChange',
    type: '(open: boolean) => void',
    description: 'Event handler called when the open state changes.',
  },
  {
    name: 'interactions',
    type: 'ElementProps[]',
    required: false,
    description: 'Custom floating-ui interactions to apply to the popover.',
  },
  {
    name: 'offset',
    type: 'number',
    required: false,
    description: 'Distance in pixels between the popover and the trigger element.',
  },
  {
    name: 'hover',
    type: 'boolean | UseHoverProps',
    defaultValue: 'false',
    description:
      'Enables hover interaction to the popover trigger. Accepts a boolean or Floating UI hover configuration options.',
  },
  {
    name: 'role',
    type: "UseRoleProps['role']",
    defaultValue: '"dialog"',
    description: 'The ARIA role applied to the popover element (e.g., "dialog", "menu", "tooltip").',
  },
  {
    name: 'matchTriggerWidth',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Forces the popover content width to match the width of the trigger element.',
  },
]

export const popoverTriggerPropsData: PropItem[] = [
  {
    name: 'asChild',
    type: 'boolean',
    defaultValue: 'false',
    description: 'If true, merges its props and refs onto its child element instead of rendering a wrapper <button>.',
  },
  {
    name: 'className',
    type: 'LithosClass',
    description: 'Additional CSS classes to apply to the trigger button.',
  },
]

export const popoverContentPropsData: PropItem[] = [
  {
    name: 'portaled',
    type: 'boolean',
    defaultValue: 'true',
    required: false,
    description: 'Whether to render the content in a React Portal.',
  },
  {
    name: 'transitionDuration',
    type: 'number',
    defaultValue: '0',
    required: false,
    description: 'Duration in milliseconds for the enter and exit transition before unmounting.',
  },
  {
    name: 'className',
    type: 'LithosClass',
    description: 'Additional CSS classes to apply to the content container.',
  },
]

export const popoverClosePropsData: PropItem[] = [
  {
    name: 'asChild',
    type: 'boolean',
    defaultValue: 'false',
    required: false,
    description: 'If true, merges its props and refs onto its child element instead of rendering a wrapper <button>.',
  },
  {
    name: 'onClick',
    type: 'function',
    description: 'Optional click handler executed before closing the popover.',
  },
  {
    name: 'className',
    type: 'LithosClass',
    description: 'Additional CSS classes to apply to the close button.',
  },
]
