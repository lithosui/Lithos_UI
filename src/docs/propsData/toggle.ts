import type { PropItem } from '../../components/ui/PropsTable'

export const toggleProps: PropItem[] = [
  {
    name: 'checked',
    type: 'boolean',
    required: false,
    description: 'Controlled checked state of the toggle.',
  },
  {
    name: 'defaultChecked',
    type: 'boolean',
    defaultValue: 'false',
    required: false,
    description: 'Initial checked state when uncontrolled.',
  },
  {
    name: 'onCheckedChange',
    type: '(checked: boolean) => void',
    required: false,
    description: 'Callback fired when checked state changes.',
  },
  {
    name: 'size',
    type: 'LithosSize',
    typeDefinition: "type LithosSize = 'sm' | 'md' | 'lg'",
    defaultValue: '"md"',
    required: false,
    description: 'Scale step for track and thumb sizing.',
  },
  {
    name: 'variant',
    type: 'ToggleVariant',
    typeDefinition: "type ToggleVariant = 'solid' | 'outlined'",
    defaultValue: '"solid"',
    required: false,
    description: 'Structural visual shell variant.',
  },
  {
    name: 'color',
    type: 'HexColor',
    required: false,
    description: 'Custom hex fill color with YIQ contrast resolution.',
  },
  {
    name: 'disabled',
    type: 'boolean',
    defaultValue: 'false',
    required: false,
    description: 'Disables interaction.',
  },
  {
    name: 'invalid',
    type: 'boolean',
    defaultValue: 'false',
    required: false,
    description: 'Marks control as invalid with danger styling and aria-invalid.',
  },
  {
    name: 'required',
    type: 'boolean',
    defaultValue: 'false',
    required: false,
    description: 'Marks control as required with aria-required.',
  },
  {
    name: 'label',
    type: 'string',
    defaultValue: '"Toggle switch"',
    required: false,
    description: 'Accessible label announced by screen readers and used as aria-label.',
  },
  {
    name: 'className',
    type: 'LithosClass',
    required: false,
    description: 'Custom CSS classes passed to the button.',
  },
]
