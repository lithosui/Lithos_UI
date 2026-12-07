import type { PropItem } from '../../components/ui/PropsTable'

const iconConfigDef = `type ToastIconConfig =
| ReactNode
| ((props: IconProps) => ReactNode)
| {
    default?: ReactNode | ((props: IconProps) => ReactNode)
    success?: ReactNode | ((props: IconProps) => ReactNode)
    danger?: ReactNode | ((props: IconProps) => ReactNode)
    loading?: ReactNode | ((props: IconProps) => ReactNode)
    warning?: ReactNode | ((props: IconProps) => ReactNode)
    info?: ReactNode | ((props: IconProps) => ReactNode)
    accent?: ReactNode | ((props: IconProps) => ReactNode)
  }`

const transitionDef = "type ToastTransition = 'slide-up' | 'slide-down' | 'fade' | 'scale' | 'none'"

export const toastProviderPropsData: PropItem[] = [
  {
    name: 'children',
    type: 'ReactNode',
    required: true,
    description: 'The React node tree wrapped with the toast context.',
  },
  {
    name: 'duration',
    type: 'ToastDuration',
    typeDefinition: `type ToastDuration = number | ToastDurationMap

type ToastDurationMap = {
  success?: number
  danger?: number
  warning?: number
  info?: number
  default?: number
  accent?: number
}`,
    defaultValue: '5000',
    description: 'Global duration in ms. Accepts a single number or an object with per-type values.',
  },
  {
    name: 'position',
    type: 'ToastPosition',
    typeDefinition: "type ToastPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'",
    defaultValue: "'bottom-right'",
    description: 'Corner position on the viewport where toasts will be.',
  },
  {
    name: 'variant',
    type: 'ToastVariant',
    typeDefinition: "type ToastVariant = 'solid' | 'outlined'",
    defaultValue: "'solid'",
    description: 'Default structural surface shell variant across the provider.',
  },
  {
    name: 'labels',
    type: 'Partial<ToastLabels>',
    description: 'Overridable UI and screen-reader labels across all toasts.',
  },
  {
    name: 'showProgress',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Enables a visual progress bar indicating the remaining lifetime of the toast globally.',
  },
  {
    name: 'transition',
    type: 'ToastTransition',
    typeDefinition: transitionDef,
    defaultValue: "Depends on position ('slide-up' for bottom, 'slide-down' for top)",
    description: 'Default entrance animation transition style.',
  },
  {
    name: 'icon',
    type: 'ToastIconConfig',
    typeDefinition: iconConfigDef,
    description: 'Global default icon configuration used by every toast.',
  },
  {
    name: 'renderToast',
    type: 'ToastRender',
    description: 'Custom renderer function for custom toast layouts across the provider.',
  },
  {
    name: 'className',
    type: 'LithosClass',
    description: 'Additional CSS classes to apply to the container.',
  },
]

export const toastPropsData: PropItem[] = [
  {
    name: 'message',
    type: 'ReactNode',
    description: 'Primary message text/content displayed inside the toast.',
  },
  {
    name: 'title',
    type: 'string',
    description: 'Optional headline text rendered at the top of the toast.',
  },
  {
    name: 'intent',
    type: 'ToastIntent',
    typeDefinition: "type ToastIntent = 'default' | 'success' | 'danger' | 'warning' | 'info' | 'accent'",
    defaultValue: '"default"',
    description: 'Defines the semantic intent tone.',
  },
  {
    name: 'variant',
    type: 'ToastVariant',
    typeDefinition: "type ToastVariant = 'solid' | 'outlined'",
    defaultValue: "'solid'",
    description: 'Structural surface shell variant.',
  },
  {
    name: 'label',
    type: 'string',
    defaultValue: "'Close notification'",
    description: 'Accessible ARIA label applied to the toast close button.',
  },
  {
    name: 'color',
    type: 'HexColor | string',
    description: 'Custom inline CSS background or accent color variable.',
  },
  {
    name: 'duration',
    type: 'number',
    defaultValue: '5000',
    description: 'Custom lifetime in milliseconds for this specific toast, overriding the provider setting.',
  },
  {
    name: 'variant',
    type: 'ToastVariant',
    typeDefinition: "type ToastVariant = 'solid' | 'outlined'",
    defaultValue: "'solid'",
    description: 'Default structural surface shell variant across the provider.',
  },
  {
    name: 'labels',
    type: 'Partial<ToastLabels>',
    description: 'Overridable UI and screen-reader labels across all toasts.',
  },
  {
    name: 'showProgress',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Enables a visual progress bar indicating the remaining lifetime for this specific toast.',
  },
  {
    name: 'transition',
    type: 'ToastTransition',
    typeDefinition: transitionDef,
    description: 'Custom entrance animation transition style for this specific toast.',
  },
  {
    name: 'loading',
    type: 'ReactNode',
    defaultValue: 'Processing...',
    description: 'Message or content displayed while the asynchronous action is pending.',
  },
  {
    name: 'success',
    type: 'ReactNode',
    defaultValue: 'Done!',
    description: 'Message or content displayed when the asynchronous action resolves successfully.',
  },
  {
    name: 'error',
    type: 'ReactNode',
    defaultValue: 'Failed!',
    description: 'Message or content displayed if the asynchronous action throws an error.',
  },
  {
    name: 'action',
    type: '() => Promise<unknown>',
    description: 'Asynchronous action function executed when the async toast runs.',
  },
  {
    name: 'icon',
    type: 'ToastIconConfig',
    typeDefinition: iconConfigDef,
    description: 'Custom icon component reference or rendered React element override.',
  },
  {
    name: 'preserveIntent',
    type: 'boolean',
    defaultValue: 'false',
    description: "Prevents intent from changing to 'success' or 'danger' automatically when an async action finishes.",
  },
]
