import type { PropItem } from '../../components/ui/PropsTable'

export const tooltipPropsData: PropItem[] = [
  {
    name: 'content',
    type: 'ReactNode',
    description: 'Shorthand tooltip content. When supplied, children acts directly as the trigger.',
  },
  {
    name: 'size',
    type: 'LithosSize',
    typeDefinition: "type LithosSize = 'sm' | 'md' | 'lg'",
    defaultValue: '"md"',
    description: 'Tooltip scale step.',
  },
  {
    name: 'variant',
    type: 'TooltipVariant',
    typeDefinition: "type TooltipVariant = 'solid' | 'outlined'",
    defaultValue: '"solid"',
    description: 'Structural surface shell variant.',
  },
  {
    name: 'intent',
    type: 'TooltipIntent',
    typeDefinition: "type TooltipIntent = 'default' | 'accent'",
    defaultValue: '"default"',
    description: 'Semantic color tone.',
  },
  {
    name: 'defaultOpen',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Initial visibility state when uncontrolled.',
  },
  {
    name: '...props',
    type: "Omit<PopoverOptions, 'modal' | 'variant'>",
    description:
      'Accepts Popover configuration options (placement, offset, open, onOpenChange, hover, etc.), excluding modal mode.',
  },
]

export const tooltipTriggerPropsData: PropItem[] = [
  {
    name: '...props',
    type: 'PopoverTriggerProps',
    description:
      'Accepts all PopoverTrigger props (including asChild, className, and all HTML attributes/event handlers).',
  },
]

export const tooltipContentPropsData: PropItem[] = [
  {
    name: 'variant',
    type: 'TooltipVariant',
    typeDefinition: "type TooltipVariant = 'solid' | 'outlined'",
    defaultValue: '"solid"',
    description: 'The structural visual style variant of the tooltip surface.',
  },
  {
    name: 'intent',
    type: 'TooltipIntent',
    typeDefinition: "type TooltipIntent = 'default' | 'accent'",
    defaultValue: '"default"',
    description: 'Semantic color tone for solid variant tooltips.',
  },
  {
    name: 'size',
    type: 'LithosSize',
    typeDefinition: "type LithosSize = 'sm' | 'md' | 'lg'",
    defaultValue: '"md"',
    description: 'Scale density for tooltip padding and typography.',
  },
  {
    name: '...props',
    type: 'PopoverContentProps',
    description:
      'Accepts all remaining PopoverContent props (such as portaled, className, transitionDuration, and HTML attributes).',
  },
]

export const useTooltipPropsData: PropItem[] = [
  {
    name: 'open',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Indicates whether the tooltip overlay is currently open.',
  },
  {
    name: 'setOpen',
    type: '(open: boolean) => void',
    defaultValue: '(open) => void',
    description: 'State dispatch handler passed directly from Popover context to toggle visibility.',
  },
  {
    name: 'arrowRef',
    type: 'RefObject<SVGSVGElement | null>',
    defaultValue: '{ current: null }',
    description: 'Mutable ref object bound to the FloatingArrow element rendered inside TooltipContent.',
  },
]
