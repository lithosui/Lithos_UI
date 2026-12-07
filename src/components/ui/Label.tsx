/**
 * @fileoverview Native form label with Lithos typography and explicit state styling.
 * - Uses the shared label-size token; spacing uses margins, never CSS gap.
 * - Preserves native label activation and React 19 ref support.
 * - No click physics: labels delegate interaction to their associated controls.
 */
import type { IntentProps, LithosElementProps, LithosIntent, LithosSize, SizeProps } from '../../core/types'
import { cn } from '../../utils/cn'

/** Supported label typography sizes. */
export type LabelSize = LithosSize

/** Supported label semantic tones. */
export type LabelIntent = Extract<LithosIntent, 'default' | 'danger'>

/** Native label attributes and Lithos presentation options. */
export interface LabelProps extends LithosElementProps<'label'>, SizeProps<LabelSize>, IntentProps<LabelIntent> {
  /** Shows a decorative required marker. Set required on the control too. @default false */
  required?: boolean | undefined
  /** Dims the label. Disable the associated control separately. @default false */
  disabled?: boolean | undefined
  /** Applies error/invalid visual emphasis. @default false */
  invalid?: boolean | undefined
}

const sizeStyles: Record<LabelSize, string> = {
  sm: 'text-xs',
  md: 'text-(length:--lithos-label-size)',
  lg: 'text-lg',
}

/** Semantic label for a control connected through htmlFor or nested inside it. */
export const Label = ({
  size = 'md',
  intent = 'default',
  required = false,
  disabled = false,
  invalid = false,
  className,
  children,
  ...props
}: LabelProps) => {
  const isDanger = invalid || intent === 'danger'

  return (
    <label
      {...props}
      data-disabled={disabled || undefined}
      data-required={required || undefined}
      data-invalid={invalid || undefined}
      className={cn(
        'inline-block font-extrabold tracking-wide uppercase text-(--lithos-text) peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
        sizeStyles[size],
        isDanger && 'text-[#cc0000]',
        disabled && 'cursor-not-allowed opacity-50',
        className
      )}
    >
      {children}
      {required && (
        <span aria-hidden="true" className="ms-1">
          *
        </span>
      )}
    </label>
  )
}
