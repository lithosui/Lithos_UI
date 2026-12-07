import type { ReactNode, RefObject } from 'react'
import type { PopoverOptions, PopoverContentProps } from '../Popover'
import type { LithosIntent, LithosSize, LithosVariant } from '../../../core/types'

/** Structural visual shell variant supported by `Tooltip`. */
export type TooltipVariant = Extract<LithosVariant, 'solid' | 'outlined'>

/** Semantic color intent supported by `Tooltip`. */
export type TooltipIntent = Extract<LithosIntent, 'default' | 'accent'>

/**
 * Props for the root Tooltip component.
 * Extends PopoverOptions without modal configuration, as tooltips are strictly non-modal overlays.
 */
export type TooltipProps = Omit<PopoverOptions, 'modal' | 'variant'> & {
  /** Scale step for tooltip padding and typography. @default 'md' */
  size?: LithosSize | undefined

  /** Structural surface shell variant. @default 'solid' */
  variant?: TooltipVariant | undefined

  /** Semantic color tone. @default 'default' */
  intent?: TooltipIntent | undefined

  /** Optional shorthand tooltip content; when passed, `children` becomes the trigger. */
  content?: ReactNode | undefined

  /** The trigger (when `content` is set) or compound `TooltipTrigger` + `TooltipContent` children. */
  children: ReactNode
}

/**
 * Return type provided by the Tooltip context.
 * Exposes open state controls alongside the SVG arrow element reference.
 */
export type TooltipReturn = {
  /** Indicates whether the tooltip is currently visible. */
  open: boolean

  /** Callback to programmatically update the tooltip visibility state. */
  setOpen: (open: boolean) => void

  /** Ref object attached to the FloatingArrow element inside TooltipContent. */
  arrowRef: RefObject<SVGSVGElement | null>

  /** Tooltip size scale. */
  size: LithosSize

  /** Tooltip structural variant. */
  variant: TooltipVariant

  /** Tooltip color intent. */
  intent: TooltipIntent
}

/**
 * Props for the TooltipContent component.
 * Inherits popover content props while supporting visual variant and intent overrides.
 */
export interface TooltipContentProps extends PopoverContentProps {
  /**
   * Structural surface shell variant.
   * @default 'solid'
   */
  variant?: TooltipVariant | undefined

  /**
   * Semantic color tone.
   * @default 'default'
   */
  intent?: TooltipIntent | undefined

  /**
   * Tooltip scale step.
   * @default 'md'
   */
  size?: LithosSize | undefined
}
