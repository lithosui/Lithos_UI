/**
 * @fileoverview Lithos UI kinetic toggle.
 * - Zero-gap: fixed track and thumb dimensions make the motion arithmetic exact.
 * - Neo-brutalist physics: shadow steps move; the parent never translates.
 * - Binary contrast: thumb and track invert as one hard state change.
 */
import { Button } from './Button'
import { cn } from '../../utils/cn'
import { useControllableState } from '../../core/hooks/useControllableState'
import { mergeLabels } from '../../core/utils/mergeLabels'
import type {
  CheckableProps,
  LabelsProps,
  LithosElementProps,
  LithosSize,
  LithosVariant,
  SizeProps,
  VariantProps,
} from '../../core/types'

/** Dimensions supported by `Toggle`. */
export type ToggleSize = LithosSize

/** Visual shell variants supported by `Toggle`. */
export type ToggleVariant = Extract<LithosVariant, 'solid' | 'outlined'>

/** Overridable ARIA labels for `Toggle`. */
export interface ToggleLabels {
  label: string
}

const DEFAULT_LABELS: ToggleLabels = {
  label: 'Toggle switch',
}

/** Props configuration interface for the `Toggle` component. */
export interface ToggleProps
  extends
    Omit<LithosElementProps<'button'>, 'color'>,
    CheckableProps,
    SizeProps<ToggleSize>,
    VariantProps<ToggleVariant>,
    LabelsProps<ToggleLabels> {
  /** Applies invalid validation semantics. @default false */
  invalid?: boolean | undefined
  /** Marks toggle as required for accessibility. @default false */
  required?: boolean | undefined
}

const trackSizeStyles: Record<ToggleSize, { track: string; thumb: string; translate: string }> = {
  sm: { track: 'h-2.5 w-5', thumb: 'h-1.5 w-1.5', translate: 'translate-x-2' },
  md: { track: 'h-3 w-6', thumb: 'h-2 w-2', translate: 'translate-x-2' },
  lg: { track: 'h-4 w-8', thumb: 'h-2.5 w-2.5', translate: 'translate-x-3' },
}

/**
 * Kinetic toggle switch primitive supporting controlled (`checked`/`onCheckedChange`) and uncontrolled (`defaultChecked`) modes.
 */
export const Toggle = ({
  checked: controlledChecked,
  defaultChecked = false,
  onCheckedChange,
  size = 'md',
  variant = 'solid',
  invalid = false,
  required = false,
  disabled = false,
  labels,
  onClick,
  className,
  'aria-label': ariaLabel,
  ...rest
}: ToggleProps) => {
  const [checked, setChecked] = useControllableState({
    value: controlledChecked,
    defaultValue: defaultChecked,
    onChange: onCheckedChange,
  })
  const mergedLabels = mergeLabels(DEFAULT_LABELS, labels)
  const resolvedLabel = ariaLabel ?? mergedLabels.label
  const sizing = trackSizeStyles[size]

  return (
    <Button
      variant={variant}
      intent="default"
      disabled={disabled}
      aria-pressed={checked}
      aria-label={resolvedLabel}
      aria-invalid={invalid || undefined}
      aria-required={required || undefined}
      onClick={(e) => {
        onClick?.(e)
        setChecked((prev) => !prev)
      }}
      className={cn(
        'bg-white px-1 py-1 shadow-none active:translate-none rounded-(--lithos-radius)',
        invalid && 'border-[#ff0000]',
        className
      )}
      {...rest}
    >
      <span
        className={cn(
          'flex items-center border-2 border-black p-0.5 transition-colors duration-150 ease-out rounded-[inherit]',
          sizing.track,
          checked ? (variant === 'outlined' ? 'bg-(--lithos-accent)' : 'bg-black') : 'bg-white'
        )}
      >
        <span
          className={cn(
            'block border-2 transition-transform duration-150 ease-out rounded-[inherit]',
            sizing.thumb,
            checked ? `${sizing.translate} border-white bg-white` : 'translate-x-0 border-black bg-black'
          )}
        />
      </span>

      <span className="sr-only">{resolvedLabel}</span>
    </Button>
  )
}
