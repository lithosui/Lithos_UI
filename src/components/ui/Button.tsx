/**
 * @fileoverview Lithos UI button primitive.
 * - Centralizes `.lithos-click` physics behind a typed `variant` prop so call sites stop hand-rolling className strings.
 * - Text variant overrides `.lithos-click`'s border/shadow to stay flat: text only, no outline, no background fill.
 * - Zero-Gap Rule: `iconLeft`/`iconRight` spacing and `ButtonGroup` layout use explicit margins, never CSS `gap`.
 * - Native `type="button"` default prevents accidental form submission; opt into `type="submit"` explicitly.
 */
import type { ReactNode } from 'react'
import type {
  HexColorProps,
  IntentProps,
  LithosElementProps,
  LithosIntent,
  LithosOrientation,
  LithosSize,
  LithosVariant,
  SizeProps,
  VariantProps,
} from '../../core/types'
import { cn } from '../../utils/cn'
import { colors } from '../../utils/colors'
import { getContrastText } from '../../utils/yiq'

/** Structural visual shell variant for the `Button`. */
export type ButtonVariant = LithosVariant

/** Semantic tone intent for the `Button`. */
export type ButtonIntent = Extract<LithosIntent, 'default' | 'accent' | 'success' | 'warning' | 'danger'>

/** Dimension scale for the `Button`. */
export type ButtonSize = LithosSize

/** Available `Button` types. */
export type ButtonType = 'button' | 'submit' | 'reset'

/** Available `ButtonGroup` orientation values. */
export type ButtonGroupOrientation = LithosOrientation

/** Props for the `Button` component. */
export interface ButtonProps
  extends
    Omit<LithosElementProps<'button'>, 'type' | 'color'>,
    SizeProps<ButtonSize>,
    VariantProps<ButtonVariant>,
    IntentProps<ButtonIntent>,
    HexColorProps {
  /** Expands the button width to 100% of its container. @default false */
  fullWidth?: boolean | undefined

  /** Marks the button as busy/loading and disables interaction. @default false */
  loading?: boolean | undefined

  /** HTML button type attribute. @default 'button' */
  type?: ButtonType | undefined

  /** Optional icon node rendered before the button text. */
  iconLeft?: ReactNode

  /** Optional icon node rendered after the button text. */
  iconRight?: ReactNode
}

const sizeClass: Record<ButtonSize, string> = {
  sm: 'px-2.5 py-1.5 text-xs',
  md: 'px-3 py-2 text-sm',
  lg: 'px-4 py-2.5 text-base',
}

const resolveButtonClasses = (variant: ButtonVariant, intent: ButtonIntent): string => {
  if (variant === 'plain') {
    const hoverIntent =
      intent === 'danger'
        ? 'text-[#cc0000] hover:bg-[#ff0000]/10'
        : intent === 'accent'
          ? 'text-(--lithos-text) hover:bg-(--lithos-accent) hover:text-(--lithos-accent-text)'
          : 'text-(--lithos-text) hover:bg-(--lithos-surface-hover)'
    return `bg-transparent border-transparent shadow-none hover:shadow-none ${hoverIntent}`
  }

  if (variant === 'outlined') {
    if (intent === 'accent') {
      return 'bg-(--lithos-surface) text-(--lithos-text) hover:bg-(--lithos-accent) hover:text-(--lithos-accent-text)'
    }
    return 'bg-(--lithos-surface) text-(--lithos-text)'
  }

  if (variant === 'soft') {
    if (intent === 'accent') {
      return 'bg-[color-mix(in_srgb,var(--lithos-accent)_18%,var(--lithos-surface))] text-(--lithos-text)'
    }
    return 'bg-(--lithos-surface-hover) text-(--lithos-text)'
  }

  // solid
  if (intent === 'accent') return 'bg-(--lithos-accent) text-(--lithos-accent-text)'
  if (intent === 'default') return 'bg-(--lithos-text) text-(--lithos-bg) border-(--lithos-bg)'
  return ''
}

/**
 * Interactive button component featuring neo-brutalist click physics,
 * standardized variant/intent/size props, optional icon slots, and disabled states.
 */
export const Button = ({
  size = 'md',
  variant = 'solid',
  intent = 'accent',
  color,
  fullWidth = false,
  loading = false,
  disabled,
  type = 'button',
  iconLeft,
  iconRight,
  className,
  children,
  style,
  ...rest
}: ButtonProps) => {
  const isDisabled = Boolean(disabled || loading)
  const resolvedTone =
    color || (intent === 'success' || intent === 'warning' || intent === 'danger' ? colors[intent] : undefined)

  const toneStyle = resolvedTone
    ? variant === 'solid'
      ? { backgroundColor: resolvedTone, color: getContrastText(resolvedTone) }
      : variant === 'outlined'
        ? { backgroundColor: 'var(--lithos-surface)', color: resolvedTone, borderColor: resolvedTone }
        : variant === 'soft'
          ? {
              backgroundColor: `color-mix(in srgb, ${resolvedTone} 18%, var(--lithos-surface))`,
              color: 'var(--lithos-text)',
              borderColor: resolvedTone,
            }
          : { color: resolvedTone }
    : {}

  const classes = [
    'lithos-click rounded-(--lithos-radius) disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
    sizeClass[size],
    resolveButtonClasses(variant, intent),
    fullWidth && 'w-full',
    className,
  ]

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={cn(classes)}
      style={{ ...toneStyle, ...style }}
      {...rest}
    >
      {iconLeft && (
        <span className="inline-flex shrink-0 mr-2" aria-hidden="true">
          {iconLeft}
        </span>
      )}
      {children}
      {iconRight && (
        <span className="inline-flex shrink-0 ml-2" aria-hidden="true">
          {iconRight}
        </span>
      )}
    </button>
  )
}

/**
 * Props for the `ButtonGroup` container component.
 */
export interface ButtonGroupProps extends LithosElementProps<'div'> {
  /** Layout axis orientation for grouped buttons. @default 'horizontal' */
  orientation?: ButtonGroupOrientation | undefined

  /** Fuses adjacent buttons together into a single attached strip with overlapping borders. @default false */
  attached?: boolean | undefined
}

/**
 * ButtonGroup lays out `Button` primitives side by side (`horizontal`) or stacked (`vertical`).
 */
export const ButtonGroup = ({
  orientation = 'horizontal',
  attached = false,
  className,
  children,
  ...rest
}: ButtonGroupProps) => {
  const isVertical = orientation === 'vertical'

  const classes = [
    'inline-flex flex-row',
    isVertical && 'flex-col',
    attached
      ? isVertical
        ? '[&>*:not(:first-child)]:-mt-0.5'
        : '[&>*:not(:first-child)]:-ml-0.5'
      : isVertical
        ? 'space-y-2'
        : 'space-x-2',
    className,
  ]

  return (
    <div role="group" className={cn(classes)} {...rest}>
      {children}
    </div>
  )
}
