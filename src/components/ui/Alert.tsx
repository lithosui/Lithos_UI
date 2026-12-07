/**
 * @fileoverview Lithos UI alert primitive.
 * - Renders inline within the page flow; never floats or auto-dismisses like Toast.
 * - No timer, no built-in dismiss: `onClose`/`onUndo` are opt-in, so the plaque stays
 *   persistent by default and only gains actions when the consumer wires them up.
 * - `filled` keeps border/shadow on the global --lithos-border/--lithos-shadow tokens so the
 *   edge stays visible against the page regardless of fill color; `outlined` moves border/shadow
 *   onto the accent color itself since the fill no longer carries it.
 */
import type { CSSProperties } from 'react'
import { getContrastText } from '../../utils/yiq'
import { colors } from '../../utils/colors'
import { mergeLabels } from '../../core/utils/mergeLabels'
import type {
  HexColorProps,
  IntentProps,
  LabelsProps,
  LithosElementProps,
  LithosIntent,
  LithosSize,
  LithosVariant,
  SizeProps,
  VariantProps,
} from '../../core/types'
import { cn } from '../../utils/cn'
import { Button } from './Button'
import { IconUndo } from './icons/IconUndo'
import { IconClose } from './icons/IconClose'

/** Semantic tone or intent variant for the alert component. */
export type AlertIntent = LithosIntent

/** Visual styling variant for the alert background and border presentation. */
export type AlertVariant = Extract<LithosVariant, 'solid' | 'outlined' | 'soft'>

/** Size scale variant determining padding, title size, and message typography dimensions. */
export type AlertSize = LithosSize

/** Overridable ARIA labels for Alert action buttons. */
export interface AlertLabels {
  close: string
  undo: string
}

const DEFAULT_LABELS: AlertLabels = {
  close: 'Close alert',
  undo: 'Undo',
}

/** Props for the `Alert` component. */
export interface AlertProps
  extends
    Omit<LithosElementProps<'div'>, 'color'>,
    IntentProps<AlertIntent>,
    VariantProps<AlertVariant>,
    SizeProps<AlertSize>,
    HexColorProps,
    LabelsProps<AlertLabels> {
  /** Optional header title text displayed above the alert message. */
  title?: string | undefined

  /** Callback function triggered when clicking the close button. Renders the close button if provided. */
  onClose?: (() => void) | undefined

  /** Callback function triggered when clicking the undo button. Renders the undo button if provided. */
  onUndo?: (() => void) | undefined
}

const sizeStyles: Record<AlertSize, { container: string; title: string; headerGap: string; message: string }> = {
  sm: { container: 'p-3 max-w-xs', title: 'text-sm', headerGap: 'mb-2', message: 'text-xs' },
  md: { container: 'p-6 max-w-md', title: 'text-lg', headerGap: 'mb-3', message: 'text-base' },
  lg: { container: 'p-9', title: 'text-2xl', headerGap: 'mb-4', message: 'text-xl' },
}

/**
 * Inline persistent notification plaque component featuring neo-brutalist styling,
 * dynamic contrast calculation, and optional action buttons.
 *
 * @param props - Alert configuration props including intent, variant, size, title, and callbacks. - {@link AlertProps}
 * @returns Persistent alert container element.
 */
export const Alert = ({
  intent = 'default',
  variant = 'solid',
  size = 'md',
  title,
  color,
  onClose,
  onUndo,
  labels,
  className = '',
  style,
  children,
  ...props
}: AlertProps) => {
  const mergedLabels = mergeLabels(DEFAULT_LABELS, labels)
  const isAccent = intent === 'accent' && !color
  const isDefault = intent === 'default' && !color
  const accentColor = color || (intent === 'accent' ? 'var(--lithos-accent)' : colors[intent])
  const outlineColor = isDefault ? 'var(--lithos-border)' : accentColor
  const isSolid = variant === 'solid'
  const isSoft = variant === 'soft'
  const textColor = isSolid
    ? isAccent
      ? 'var(--lithos-accent-text)'
      : getContrastText(accentColor)
    : 'var(--lithos-text)'
  const sizing = sizeStyles[size]

  const actionColor = isSolid ? textColor : outlineColor

  const classes = cn(
    'border-2 w-full rounded-(--lithos-radius)',
    isSolid && 'border-(--lithos-border) shadow-[4px_4px_0px_0px_var(--lithos-shadow)]',
    sizing.container,
    className
  )

  const computedStyle: CSSProperties = isSolid
    ? { backgroundColor: accentColor, color: textColor, ...style }
    : isSoft
      ? {
          backgroundColor: `color-mix(in srgb, ${accentColor} 16%, var(--lithos-surface))`,
          color: textColor,
          borderColor: outlineColor,
          boxShadow: `4px 4px 0px 0px ${outlineColor}`,
          ...style,
        }
      : {
          backgroundColor: 'var(--lithos-bg)',
          color: textColor,
          borderColor: outlineColor,
          boxShadow: `4px 4px 0px 0px ${outlineColor}`,
          ...style,
        }

  return (
    <div role="alert" className={classes} style={computedStyle} {...props}>
      {(title || onClose || onUndo) && (
        <div className={`flex items-center ${sizing.headerGap}`}>
          {title && (
            <h4
              className={cn('font-black uppercase tracking-tighter leading-none m-0', sizing.title)}
              style={!isSolid ? { color: outlineColor } : undefined}
            >
              {title}
            </h4>
          )}

          {(onClose || onUndo) && (
            <div className="flex items-center shrink-0 ml-auto">
              {onUndo && (
                <Button
                  onClick={onUndo}
                  aria-label={mergedLabels.undo}
                  className={cn('shrink-0', onClose && 'mr-3')}
                  style={{
                    backgroundColor: isSolid ? accentColor : 'var(--lithos-bg)',
                    borderColor: actionColor,
                    color: actionColor,
                    '--lithos-shadow': actionColor,
                  }}
                >
                  <IconUndo />
                </Button>
              )}

              {onClose && (
                <Button
                  onClick={onClose}
                  aria-label={mergedLabels.close}
                  className="shrink-0"
                  style={{
                    backgroundColor: isSolid ? accentColor : 'var(--lithos-bg)',
                    borderColor: actionColor,
                    color: actionColor,
                    '--lithos-shadow': actionColor,
                  }}
                >
                  <IconClose />
                </Button>
              )}
            </div>
          )}
        </div>
      )}

      <p className={cn('leading-tight m-0 font-body', sizing.message)}>{children}</p>
    </div>
  )
}
