import type { PropItem } from '../../components/ui/PropsTable'

const sizeDef = "type DialogSize = 'sm' | 'md' | 'lg' | 'xl'"

export const dialogPropsData: PropItem[] = [
  {
    name: 'open',
    type: 'boolean',
    required: false,
    description: 'Controlled open state. When omitted, use defaultOpen and trigger for uncontrolled disclosure.',
  },
  {
    name: 'defaultOpen',
    type: 'boolean',
    defaultValue: 'false',
    required: false,
    description: 'Initial open state when uncontrolled.',
  },
  {
    name: 'onOpenChange',
    type: '(open: boolean) => void',
    required: false,
    description: 'Called when open state changes via Escape, backdrop click, trigger, or close button.',
  },
  {
    name: 'variant',
    type: 'DialogVariant',
    typeDefinition: "type DialogVariant = 'solid' | 'outlined' | 'plain'",
    defaultValue: "'outlined'",
    required: false,
    description:
      "Visual style. 'outlined' is bordered with the hard offset shadow. 'solid' keeps the border without offset shadow. 'plain' strips chrome for custom layouts.",
  },
  {
    name: 'intent',
    type: 'DialogIntent',
    typeDefinition: "type DialogIntent = 'default' | 'accent' | 'success' | 'danger' | 'warning' | 'info'",
    defaultValue: "'default'",
    required: false,
    description:
      "Semantic status color for the panel border/shadow. 'danger' also switches the ARIA role to alertdialog.",
  },
  {
    name: 'size',
    type: 'DialogSize',
    typeDefinition: sizeDef,
    defaultValue: "'md'",
    required: false,
    description: 'Panel max-width, MUI Dialog maxWidth-style scale.',
  },
  {
    name: 'scrollable',
    type: 'boolean',
    defaultValue: 'false',
    required: false,
    description:
      'Enables border dividers on DialogHeader and DialogFooter to visually separate scrollable content in DialogBody.',
  },
  {
    name: 'initialFocusRef',
    type: 'RefObject<HTMLElement | null>',
    required: false,
    description:
      'Element to focus on open instead of the first focusable child (e.g. a "Cancel" button in a destructive dialog).',
  },
  {
    name: 'trigger',
    type: 'ReactNode',
    required: false,
    description: 'Shorthand trigger element for uncontrolled disclosure.',
  },
  {
    name: 'title',
    type: 'ReactNode',
    required: false,
    description: 'Shorthand title rendered in a DialogHeader.',
  },
  {
    name: 'description',
    type: 'ReactNode',
    required: false,
    description: 'Shorthand description rendered inside DialogBody.',
  },
  {
    name: 'footer',
    type: 'ReactNode',
    required: false,
    description: 'Shorthand actions rendered in DialogFooter.',
  },
  {
    name: 'labels',
    type: 'Partial<DialogLabels>',
    required: false,
    description: 'Overridable UI and screen-reader labels (closeDialog).',
  },
  {
    name: 'children',
    type: 'ReactNode',
    required: true,
    description: 'Typically DialogHeader, DialogBody, and DialogFooter composed together.',
  },
]

export const dialogHeaderPropsData: PropItem[] = [
  {
    name: 'trigger',
    type: 'ReactNode',
    required: false,
    description: 'Shorthand trigger element for uncontrolled disclosure.',
  },
  {
    name: 'title',
    type: 'ReactNode',
    required: false,
    description: 'Shorthand title rendered in a DialogHeader.',
  },
  {
    name: 'description',
    type: 'ReactNode',
    required: false,
    description: 'Shorthand description rendered inside DialogBody.',
  },
  {
    name: 'footer',
    type: 'ReactNode',
    required: false,
    description: 'Shorthand actions rendered in DialogFooter.',
  },
  {
    name: 'labels',
    type: 'Partial<DialogLabels>',
    required: false,
    description: 'Overridable UI and screen-reader labels (closeDialog).',
  },
  {
    name: 'children',
    type: 'ReactNode',
    required: true,
    description: 'Typically a DialogTitle. The close button is appended automatically unless hideClose is set.',
  },
  {
    name: 'icon',
    type: 'ReactNode',
    required: false,
    description: 'Optional leading icon rendered to the left of the title.',
  },
  {
    name: 'hideClose',
    type: 'boolean',
    defaultValue: 'false',
    required: false,
    description: 'Hides the close (X) button. Escape and backdrop click still close the dialog either way.',
  },
  {
    name: 'className',
    type: 'LithosClass',
    required: false,
    description: 'Additional CSS classes.',
  },
]

export const dialogTitlePropsData: PropItem[] = [
  {
    name: 'trigger',
    type: 'ReactNode',
    required: false,
    description: 'Shorthand trigger element for uncontrolled disclosure.',
  },
  {
    name: 'title',
    type: 'ReactNode',
    required: false,
    description: 'Shorthand title rendered in a DialogHeader.',
  },
  {
    name: 'description',
    type: 'ReactNode',
    required: false,
    description: 'Shorthand description rendered inside DialogBody.',
  },
  {
    name: 'footer',
    type: 'ReactNode',
    required: false,
    description: 'Shorthand actions rendered in DialogFooter.',
  },
  {
    name: 'labels',
    type: 'Partial<DialogLabels>',
    required: false,
    description: 'Overridable UI and screen-reader labels (closeDialog).',
  },
  {
    name: 'children',
    type: 'ReactNode',
    required: true,
    description: 'Renders as an h2 wired to the panel via aria-labelledby automatically.',
  },
  {
    name: 'className',
    type: 'LithosClass',
    required: false,
    description: 'Additional CSS classes.',
  },
]

export const dialogBodyPropsData: PropItem[] = [
  {
    name: 'trigger',
    type: 'ReactNode',
    required: false,
    description: 'Shorthand trigger element for uncontrolled disclosure.',
  },
  {
    name: 'title',
    type: 'ReactNode',
    required: false,
    description: 'Shorthand title rendered in a DialogHeader.',
  },
  {
    name: 'description',
    type: 'ReactNode',
    required: false,
    description: 'Shorthand description rendered inside DialogBody.',
  },
  {
    name: 'footer',
    type: 'ReactNode',
    required: false,
    description: 'Shorthand actions rendered in DialogFooter.',
  },
  {
    name: 'labels',
    type: 'Partial<DialogLabels>',
    required: false,
    description: 'Overridable UI and screen-reader labels (closeDialog).',
  },
  {
    name: 'children',
    type: 'ReactNode',
    required: true,
    description: 'The only scrollable region of the panel — DialogHeader and DialogFooter stay fixed above/below it.',
  },
  {
    name: 'className',
    type: 'LithosClass',
    required: false,
    description: 'Additional CSS classes.',
  },
]

export const dialogFooterPropsData: PropItem[] = [
  {
    name: 'trigger',
    type: 'ReactNode',
    required: false,
    description: 'Shorthand trigger element for uncontrolled disclosure.',
  },
  {
    name: 'title',
    type: 'ReactNode',
    required: false,
    description: 'Shorthand title rendered in a DialogHeader.',
  },
  {
    name: 'description',
    type: 'ReactNode',
    required: false,
    description: 'Shorthand description rendered inside DialogBody.',
  },
  {
    name: 'footer',
    type: 'ReactNode',
    required: false,
    description: 'Shorthand actions rendered in DialogFooter.',
  },
  {
    name: 'labels',
    type: 'Partial<DialogLabels>',
    required: false,
    description: 'Overridable UI and screen-reader labels (closeDialog).',
  },
  {
    name: 'children',
    type: 'ReactNode',
    required: true,
    description:
      'Typically action Buttons, right-aligned. Stays fixed at the bottom of the panel when DialogBody scrolls.',
  },
  {
    name: 'className',
    type: 'LithosClass',
    required: false,
    description: 'Additional CSS classes.',
  },
]

export const customDialogPropsData: PropItem[] = [
  {
    name: 'open',
    type: 'boolean',
    required: false,
    description: 'Controlled open state of the dialog.',
  },
  {
    name: 'defaultOpen',
    type: 'boolean',
    defaultValue: 'false',
    required: false,
    description: 'Initial open state when uncontrolled.',
  },
  {
    name: 'onOpenChange',
    type: '(open: boolean) => void',
    required: false,
    description: 'Called when open state changes on Escape, backdrop click, header close, or Cancel.',
  },
  {
    name: 'onAction',
    type: '() => void',
    required: true,
    description:
      'Called when the action button is clicked. Call onOpenChange(false) yourself if the action should close the dialog.',
  },
  {
    name: 'title',
    type: 'string',
    required: true,
    description: 'Dialog heading.',
  },
  {
    name: 'message',
    type: 'ReactNode',
    required: true,
    description: 'Body content. Strings are wrapped in a styled paragraph automatically.',
  },
  {
    name: 'labels',
    type: 'Partial<CustomDialogLabels>',
    required: false,
    description: 'Overrides action and cancel button text ({ action, cancel }).',
  },
  {
    name: 'buttonVariant',
    type: 'ButtonVariant',
    defaultValue: "'primary'",
    required: false,
    description: 'Variant of the action button.',
  },
  {
    name: 'buttonColor',
    type: 'string',
    required: false,
    description: 'Custom color for the action button.',
  },
  {
    name: 'offsetColor',
    type: 'string',
    required: false,
    description: 'Custom color for the offset box-shadow of the dialog.',
  },
  {
    name: 'size',
    type: 'DialogSize',
    typeDefinition: sizeDef,
    defaultValue: "'md'",
    required: false,
    description: 'Panel max-width, matching the underlying Dialog scale.',
  },
  {
    name: 'scrollable',
    type: 'boolean',
    defaultValue: 'false',
    required: false,
    description: 'Enables border dividers on the header and footer to visually separate scrollable content.',
  },
  {
    name: 'icon',
    type: 'ReactNode',
    required: false,
    description: 'Optional icon rendered next to the title.',
  },
]
