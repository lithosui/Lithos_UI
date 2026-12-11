/**
 * @fileoverview Lithos UI tabs types and interfaces.
 * - Defines all TypeScript types and props for the Tabs component family.
 * - Includes layout variants (`TabsVariants`), context configuration, and element props.
 */

import type {
  ControllableProps,
  LithosElementProps,
  LithosOrientation,
  LithosSize,
  LithosVariant,
  SizeProps,
  VariantProps,
} from '../../../core/types'

/** Available visual layout variants for the Tabs system. */
export type TabsVariants = Extract<LithosVariant, 'solid' | 'outlined' | 'plain'> | 'underline'

/** Dimension scale for tab triggers. */
export type TabsSize = LithosSize

/** Context value interface for sharing tab state and configuration across subcomponents. */
export interface TabsContextValue {
  /** The currently active tab value. */
  value: string

  /** Function to update the active tab value. */
  onValueChange: (value: string) => void

  /** Visual layout variant of the tabs system. @default 'outlined' */
  variant: TabsVariants

  /** Layout axis orientation. @default 'horizontal' */
  orientation: LithosOrientation

  /** Trigger dimension scale. @default 'md' */
  size: TabsSize
}

/** Props for the Tabs root container component. */
export interface TabsProps
  extends
    Omit<LithosElementProps<'div'>, 'value' | 'defaultValue'>,
    ControllableProps<string>,
    VariantProps<TabsVariants>,
    SizeProps<TabsSize> {
  /** Layout axis orientation. @default 'horizontal' */
  orientation?: LithosOrientation | undefined
}

/** Props for the TabsList component. */
export type TabsListProps = LithosElementProps<'div'>

/** Props for the TabsTrigger component. */
export interface TabsTriggerProps extends LithosElementProps<'button'> {
  /** The unique value associated with this tab trigger. */
  value: string
}

/** Props for the TabsContent component. */
export interface TabsContentProps extends LithosElementProps<'div'> {
  /** The unique value that links this content panel to a specific tab trigger. */
  value: string
}
