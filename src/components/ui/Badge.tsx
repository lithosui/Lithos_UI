/**
 * @fileoverview Lithos UI badge primitive.
 * - Dynamic contrast text resolution based on YIQ color space calculated from custom HEX or preset variant backgrounds.
 * - Integrates theme-aware accentColor fallback with hard-edged neo-brutalist border and shadow geometry.
 */
import { getContrastText } from '../../utils/yiq'
import { colors } from '../../utils/colors'
import { useAccentColor } from '../../core/useAccentColor'
import type {
  HexColorProps,
  IntentProps,
  LithosElementProps,
  LithosIntent,
  LithosSize,
  LithosVariant,
  SizeProps,
  VariantProps,
} from '../../core/types'
import { cn } from '../../utils/cn'

/** Size scale variant determining padding and typography dimensions for the badge. */
export type BadgeSizes = LithosSize

/** Visual surface shell variant for the badge. */
export type BadgeVariants = Extract<LithosVariant, 'solid' | 'outlined' | 'soft'>

/** Semantic tone or intent variant for the badge background color. */
export type BadgeIntents = LithosIntent

/** Props for the `Badge` component. */
export interface BadgeProps
  extends
    Omit<LithosElementProps<'span'>, 'color'>,
    SizeProps<BadgeSizes>,
    VariantProps<BadgeVariants>,
    IntentProps<BadgeIntents>,
    HexColorProps {}

const sizeStyles: Record<BadgeSizes, string> = {
  sm: 'text-[0.65rem] px-1.5',
  md: 'text-sm px-2',
  lg: 'text-lg px-3',
}

/**
 * Inline status indicator badge component featuring neo-brutalist styling,
 * monospace uppercase typography, and automated contrast text resolution.
 *
 * @param props - Badge configuration props including size, variant, intent, color, and children content. - {@link BadgeProps}
 * @returns Status badge container element.
 */
export const Badge = ({
  children,
  className = '',
  size = 'md',
  variant = 'solid',
  intent = 'default',
  color,
  style,
  ...props
}: BadgeProps) => {
  const { accentColor } = useAccentColor()

  const resolvedColor = color || (intent === 'accent' ? accentColor : colors[intent])
  const contrastedColor = getContrastText(resolvedColor)
  const isDefaultOutline = !color && intent === 'default'

  const variantStyle =
    variant === 'solid'
      ? { backgroundColor: resolvedColor, color: contrastedColor }
      : variant === 'outlined'
        ? {
            backgroundColor: 'var(--lithos-surface)',
            color: isDefaultOutline ? 'var(--lithos-text)' : resolvedColor,
            borderColor: isDefaultOutline ? 'var(--lithos-border)' : resolvedColor,
          }
        : {
            backgroundColor: `color-mix(in srgb, ${resolvedColor} 18%, var(--lithos-surface))`,
            color: 'var(--lithos-text)',
            borderColor: isDefaultOutline ? 'var(--lithos-border)' : resolvedColor,
          }

  const classes = cn(
    'inline-flex items-center uppercase font-(--font-mono) font-bold border-2 border-(--lithos-border) shadow-[1px_1px_0_0_var(--lithos-border)] py-1 w-max rounded-(--lithos-radius)',
    sizeStyles[size],
    className
  )

  return (
    <span className={classes} style={{ ...variantStyle, ...style }} {...props}>
      {children}
    </span>
  )
}
