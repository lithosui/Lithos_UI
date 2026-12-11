/**
 * @fileoverview Lithos UI dialog primitive type definitions and interfaces.
 * - Defines variants, intents, sizes, context contracts, and component prop configurations.
 */
import type { RefObject, ReactNode } from 'react'
import type { LithosElementProps, LithosIntent, LithosVariant, OverlayProps, PartialLabels } from '../../../core/types'
import type { ButtonVariant } from '../Button'

/**
 * Structural visual variants supported by the dialog panel.
 */
export type DialogVariant = Extract<LithosVariant, 'solid' | 'outlined' | 'plain'>

/**
 * Semantic intent styling categories for dialog accents and borders.
 */
export type DialogIntent = LithosIntent

/**
 * Maximum width scale options for the dialog container.
 */
export type DialogSize = 'sm' | 'md' | 'lg' | 'xl'

/** Overridable UI and screen-reader labels for `Dialog`. */
export interface DialogLabels {
  closeDialog: string
}

/**
 * Props configuration interface for the root `Dialog` component.
 */
export interface DialogProps extends Omit<LithosElementProps<'div'>, 'title'>, OverlayProps {
  /** Structural visual variant style. @default 'outlined' */
  variant?: DialogVariant

  /** Semantic accent intent styling category. @default 'default' */
  intent?: DialogIntent | undefined

  /** Maximum width sizing scale for the panel. @default 'md' */
  size?: DialogSize

  /** Custom override hex color string for brutalist offset shadows. */
  offsetColor?: string

  /** Enables inner scroll boundaries and dividing border separators for header and footer. */
  scrollable?: boolean

  /** Optional reference to an element that should receive initial focus upon opening. */
  initialFocusRef?: RefObject<HTMLElement | null>

  /** Optional shorthand trigger element for uncontrolled disclosure. */
  trigger?: ReactNode | undefined

  /** Optional shorthand header title rendered inside `DialogHeader` + `DialogTitle`. */
  title?: ReactNode | undefined

  /** Optional shorthand description paragraph rendered above dialog body content. */
  description?: ReactNode | undefined

  /** Optional shorthand footer actions rendered inside `DialogFooter`. */
  footer?: ReactNode | undefined

  /** Overridable UI and screen-reader labels. */
  labels?: PartialLabels<DialogLabels> | undefined
}

/**
 * Context value contract shared across dialog sub-components.
 */
export interface DialogContextType {
  /** Callback dispatcher to close the dialog overlay. */
  onClose: () => void

  /** Unique HTML identifier assigned to the dialog title element for screen readers. */
  titleId: string

  /** Indicates whether the dialog layout enforces scrollable container boundaries. */
  scrollable?: boolean

  /** Merged UI labels. */
  labels: DialogLabels
}

/**
 * Props configuration interface for the `DialogHeader` component.
 */
export interface DialogHeaderProps extends LithosElementProps<'div'> {
  /** Optional leading icon element rendered inside the header section. */
  icon?: ReactNode

  /** Hides the default dismiss close button in the top right corner. */
  hideClose?: boolean
}

/**
 * Props configuration interface for the `DialogTitle` component.
 */
export type DialogTitleProps = LithosElementProps<'h2'>

/**
 * Props configuration interface for the `DialogBody` component.
 */
export type DialogBodyProps = LithosElementProps<'div'>

/**
 * Props configuration interface for the `DialogFooter` component.
 */
export type DialogFooterProps = LithosElementProps<'div'>

/** Overridable button labels for `CustomDialog`. */
export interface CustomDialogLabels {
  action: string
  cancel: string
}

/**
 * Props configuration interface for the `CustomDialog` composite component.
 */
export interface CustomDialogProps extends OverlayProps {
  /** Callback function triggered upon activating the primary action button. */
  onAction: () => void

  /** Title text heading displayed in the dialog header. */
  title: string

  /** Message body content string or custom React nodes. */
  message: ReactNode

  /** Visual variant style for the primary action button. */
  buttonVariant?: ButtonVariant

  /** Custom color string for the primary action button. */
  buttonColor?: string

  /** Custom override hex color string for brutalist offset shadows. */
  offsetColor?: string

  /** Semantic accent intent styling category. */
  intent?: DialogIntent | undefined

  /** Enables inner scroll boundaries and dividing border separators. */
  scrollable?: boolean

  /** Maximum width sizing scale for the panel. */
  size?: DialogSize

  /** Optional leading icon element rendered inside the header. */
  icon?: ReactNode

  /** Optional trigger element for uncontrolled usage. */
  trigger?: ReactNode | undefined

  /** Overridable action and cancel labels. */
  labels?: PartialLabels<CustomDialogLabels> | undefined
}
