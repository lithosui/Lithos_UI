import type { PropItem } from '../../components/ui/PropsTable'

export const buttonPropsData: PropItem[] = [
  {
    name: 'size',
    type: 'LithosSize',
    typeDefinition: "type LithosSize = 'sm' | 'md' | 'lg'",
    defaultValue: "'md'",
    required: false,
    description: 'Scale step controlling height, padding, and typography.',
  },
  {
    name: 'variant',
    type: 'ButtonVariant',
    typeDefinition: "type ButtonVariant = 'solid' | 'outlined' | 'soft' | 'plain'",
    defaultValue: "'solid'",
    required: false,
    description: 'Structural surface shell variant.',
  },
  {
    name: 'intent',
    type: 'ButtonIntent',
    typeDefinition: "type ButtonIntent = 'default' | 'accent' | 'success' | 'danger' | 'warning' | 'info'",
    defaultValue: "'accent'",
    required: false,
    description: 'Semantic color intent.',
  },
  {
    name: 'loading',
    type: 'boolean',
    defaultValue: 'false',
    required: false,
    description: 'Displays loading indicator and disables clicks.',
  },
  {
    name: 'color',
    type: 'string',
    required: false,
    description: 'Custom background color for the solid variant. Text color automatically adapts for contrast.',
  },
  {
    name: 'fullWidth',
    type: 'boolean',
    defaultValue: 'false',
    required: false,
    description: 'Expands the button to fill its container width.',
  },
  {
    name: 'type',
    type: 'ButtonType',
    typeDefinition: "type ButtonType = 'button' | 'submit' | 'reset'",
    defaultValue: "'button'",
    required: false,
    description: 'Native HTML button type.',
  },
  {
    name: 'iconLeft',
    type: 'ReactNode',
    required: false,
    description: 'Icon rendered before the button label.',
  },
  {
    name: 'iconRight',
    type: 'ReactNode',
    required: false,
    description: 'Icon rendered after the button label.',
  },
  {
    name: 'children',
    type: 'ReactNode',
    required: true,
    description: 'Content rendered inside the button.',
  },
  {
    name: 'className',
    type: 'LithosClass',
    required: false,
    description: 'Additional CSS classes.',
  },
]

export const buttonGroupPropsData: PropItem[] = [
  {
    name: 'orientation',
    type: 'LithosOrientation',
    typeDefinition: "type LithosOrientation = 'horizontal' | 'vertical'",
    defaultValue: "'horizontal'",
    required: false,
    description: 'Lays buttons out side by side or stacked.',
  },
  {
    name: 'size',
    type: 'LithosSize',
    typeDefinition: "type LithosSize = 'sm' | 'md' | 'lg'",
    required: false,
    description: 'Shared size scale forwarded to child buttons.',
  },
  {
    name: 'attached',
    type: 'boolean',
    defaultValue: 'false',
    required: false,
    description: 'Fuses adjacent buttons into a single hard-bordered strip instead of spacing them apart.',
  },
  {
    name: 'children',
    type: 'ReactNode',
    required: true,
    description: 'Button elements to lay out.',
  },
  {
    name: 'className',
    type: 'LithosClass',
    required: false,
    description: 'Additional CSS classes.',
  },
]
