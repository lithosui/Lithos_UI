import type { PropItem } from '../../components/ui/PropsTable'

const spacingDef = "type CardSpacing = 'sm' | 'md' | 'lg'"

export const cardPropsData: PropItem[] = [
  {
    name: 'size',
    type: 'LithosSize',
    typeDefinition: spacingDef,
    defaultValue: "'md'",
    required: false,
    description: 'Internal padding scale propagated to CardContent and CardFooter.',
  },
  {
    name: 'variant',
    type: 'CardVariants',
    typeDefinition: "type CardVariants = 'solid' | 'outlined' | 'soft' | 'plain'",
    defaultValue: "'outlined'",
    required: false,
    description: 'Structural surface shell variant.',
  },
  {
    name: 'intent',
    type: 'CardIntent',
    typeDefinition: "type CardIntent = 'default' | 'accent'",
    defaultValue: "'default'",
    required: false,
    description: 'Semantic tone accent.',
  },
  {
    name: 'imageOverlay',
    type: 'boolean',
    defaultValue: 'false',
    required: false,
    description: 'Enables overlay layout for full-bleed CardImage backgrounds.',
  },
  {
    name: 'interactive',
    type: 'CardInteractive',
    typeDefinition: "type CardInteractive = boolean | 'elevate'",
    defaultValue: 'false',
    required: false,
    description:
      "Enables hover physics. true expands the shadow (default offset). 'elevate' translates the card on the Y-axis.",
  },
  {
    name: 'className',
    type: 'LithosClass',
    required: false,
    description: 'Additional CSS classes.',
  },
]

export const cardImagePropsData: PropItem[] = [
  {
    name: 'src',
    type: 'string',
    required: true,
    description: 'Image source URL.',
  },
  {
    name: 'alt',
    type: 'string',
    required: true,
    description: 'Accessible alternative text describing the image.',
  },
  {
    name: 'isBackground',
    type: 'boolean',
    defaultValue: 'false',
    required: false,
    description: 'Positions the image absolutely to bleed behind CardContent instead of stacking above it.',
  },
  {
    name: 'className',
    type: 'LithosClass',
    required: false,
    description: 'Additional CSS classes.',
  },
]

export const cardContentPropsData: PropItem[] = [
  {
    name: 'spacing',
    type: 'CardSpacing',
    typeDefinition: spacingDef,
    defaultValue: "'md'",
    required: false,
    description: 'Internal padding scale.',
  },
  {
    name: 'className',
    type: 'LithosClass',
    required: false,
    description: 'Additional CSS classes.',
  },
]

export const cardTitlePropsData: PropItem[] = [
  {
    name: 'className',
    type: 'LithosClass',
    required: false,
    description: 'Additional CSS classes.',
  },
]

export const cardDescriptionPropsData: PropItem[] = [
  {
    name: 'className',
    type: 'LithosClass',
    required: false,
    description: 'Additional CSS classes.',
  },
]

export const cardFooterPropsData: PropItem[] = [
  {
    name: 'spacing',
    type: 'CardSpacing',
    typeDefinition: spacingDef,
    defaultValue: "'md'",
    required: false,
    description: 'Internal padding scale, matched to the adjacent CardContent.',
  },
  {
    name: 'className',
    type: 'LithosClass',
    required: false,
    description: 'Additional CSS classes.',
  },
]
