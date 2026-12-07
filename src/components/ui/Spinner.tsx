/**
 * @fileoverview Lithos UI loading spinner primitive component.
 * - Neobrutalism-inspired animated loading indicator supporting multiple icon bibliographies.
 * - Provides color intent variants, size scaling, and anticlockwise animation direction controls.
 * - Compliant with accessibility standards using `role="status"` and screen reader text.
 */
import { FiLoader, FiRefreshCw, FiRefreshCcw, FiSettings } from 'react-icons/fi'
import { VscLoading } from 'react-icons/vsc'
import { LuLoaderCircle, LuLoader } from 'react-icons/lu'
import { TbLoader2, TbLoader3 } from 'react-icons/tb'
import { PiSpinnerGap, PiCircleNotch } from 'react-icons/pi'
import { RiLoader2Line, RiLoader3Line, RiLoader4Line } from 'react-icons/ri'
import { cn } from '../../utils/cn'
import { mergeLabels } from '../../core/utils/mergeLabels'
import type { IntentProps, LabelsProps, LithosElementProps, LithosIntent } from '../../core/types'

/** Visual intent color variants supported by the spinner component. */
export type SpinnerIntent = Extract<LithosIntent, 'default' | 'accent'>

/** Overridable ARIA and screen-reader labels for Spinner. */
export interface SpinnerLabels {
  loading: string
}

const DEFAULT_LABELS: SpinnerLabels = {
  loading: 'Loading',
}

/** Icon library keys supported for rendering the spinner element. */
export type SpinnerIconType =
  | 'FiLoader'
  | 'FiRefreshCw'
  | 'FiRefreshCcw'
  | 'FiSettings'
  | 'VscLoading'
  | 'LuLoaderCircle'
  | 'LuLoader'
  | 'TbLoader2'
  | 'TbLoader3'
  | 'PiSpinnerGap'
  | 'PiCircleNotch'
  | 'RiLoader2Line'
  | 'RiLoader3Line'
  | 'RiLoader4Line'

/**
 * Props configuration interface for the `Spinner` component.
 */
export interface SpinnerProps
  extends LithosElementProps<'div'>, IntentProps<SpinnerIntent>, LabelsProps<SpinnerLabels> {
  /**
   * Dimension size value for the spinner icon (number or CSS string).
   * @default 24
   */
  size?: number | string | undefined

  /** Custom CSS color override value. */
  color?: string | undefined

  /**
   * Icon bibliography type key.
   * @default 'FiLoader'
   */
  icon?: SpinnerIconType | undefined

  /**
   * Reverses the rotation animation direction counterclockwise.
   * @default false
   */
  anticlockwise?: boolean | undefined
}

const iconMap: Record<SpinnerIconType, React.ElementType> = {
  FiLoader,
  FiRefreshCw,
  FiRefreshCcw,
  FiSettings,
  VscLoading,
  LuLoaderCircle,
  LuLoader,
  TbLoader2,
  TbLoader3,
  PiSpinnerGap,
  PiCircleNotch,
  RiLoader2Line,
  RiLoader3Line,
  RiLoader4Line,
}

const intentClass: Record<SpinnerIntent, string> = {
  default: 'text-current',
  accent: 'text-(--lithos-accent)',
}

/**
 * Spinner primitive component rendering animated loading indicators with flexible icon styles and spin directions.
 *
 * @param props - Spinner properties including sizes, intents, icons, colors, labels, and anticlockwise settings. - {@link SpinnerProps}
 * @returns Spinner status wrapper div element.
 */
export const Spinner = ({
  size = 24,
  color,
  intent = 'default',
  icon = 'FiLoader',
  anticlockwise = false,
  labels,
  className,
  style,
  ...rest
}: SpinnerProps) => {
  const Icon = iconMap[icon] || FiLoader
  const mergedLabels = mergeLabels(DEFAULT_LABELS, labels)

  return (
    <div
      role="status"
      aria-label={mergedLabels.loading}
      className={cn(
        'inline-flex items-center justify-center animate-spin motion-reduce:animate-none',
        anticlockwise && '[animation-direction:reverse]',
        !color && intentClass[intent],
        className
      )}
      style={{ color, ...style }}
      {...rest}
    >
      <Icon size={size} strokeWidth={3} />
      <span className="sr-only">{mergedLabels.loading}</span>
    </div>
  )
}
