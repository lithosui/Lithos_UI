/**
 * @fileoverview Lithos UI tabs component primitive.
 * - Context-driven architecture: manages active state across internal boundaries using React Context.
 * - Supports three visual variants: Default (brutalist block), Underline (clean bottom border), and Vertical (side-stacked list).
 * - Underline variant explicitly strips the base `.lithos-click` borders in favor of a minimal bottom stroke.
 * - Implements native WAI-ARIA roles (`tablist`, `tab`, `tabpanel`) out of the box.
 */

import { cn } from '../../../utils/cn'
import { useControllableState } from '../../../core/hooks/useControllableState'
import type { LithosSize } from '../../../core/types'
import { Button } from '../Button'
import { TabsContext, useTabs } from './useTabs'
import type { TabsProps, TabsListProps, TabsTriggerProps, TabsContentProps } from './tabs.types'

const triggerSizeStyles: Record<LithosSize, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-6 py-2.5 text-sm',
  lg: 'px-7 py-3 text-base',
}

/**
 * Root Tabs component that provides state management and context for subcomponents.
 */
export const Tabs = ({
  defaultValue = '',
  value: controlledValue,
  onValueChange,
  variant = 'outlined',
  orientation = 'horizontal',
  size = 'md',
  className,
  children,
  ...rest
}: TabsProps) => {
  const [value, setValue] = useControllableState({
    value: controlledValue,
    defaultValue,
    onChange: onValueChange,
  })

  return (
    <TabsContext.Provider value={{ value, onValueChange: setValue, variant, orientation, size }}>
      <div
        className={cn(
          'w-full',
          orientation === 'vertical' && 'flex flex-col sm:flex-row space-y-6 sm:space-y-0 sm:space-x-6',
          className
        )}
        data-state={value}
        {...rest}
      >
        {children}
      </div>
    </TabsContext.Provider>
  )
}

/**
 * Container component for tab triggers.
 */
export const TabsList = ({ className, children, ...rest }: TabsListProps) => {
  const { variant, orientation } = useTabs()

  return (
    <div
      role="tablist"
      aria-orientation={orientation}
      className={cn(
        'flex',
        orientation === 'vertical'
          ? 'flex-col items-stretch [&>*:not(:first-child)]:mt-4 min-w-[150px]'
          : variant === 'underline'
            ? 'flex-row items-center w-full'
            : 'flex-row flex-wrap items-center -m-1 [&>*]:m-1',
        className
      )}
      {...rest}
    >
      {children}
    </div>
  )
}

/**
 * Button component that activates a specific tab panel.
 */
export const TabsTrigger = ({ value, className, children, ...rest }: TabsTriggerProps) => {
  const { value: selectedValue, onValueChange, variant, size } = useTabs()
  const isSelected = selectedValue === value

  return (
    <Button
      role="tab"
      aria-selected={isSelected}
      data-state={isSelected ? 'active' : 'inactive'}
      variant={variant === 'underline' || variant === 'plain' ? 'plain' : variant === 'solid' ? 'solid' : 'outlined'}
      intent={isSelected ? 'accent' : 'default'}
      onClick={() => onValueChange(value)}
      className={cn(
        'whitespace-nowrap font-bold',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-(--lithos-accent)',
        'disabled:pointer-events-none disabled:opacity-50',
        variant === 'underline' && [
          'border-0 border-b-4 border-transparent px-2 py-2 active:translate-none',
          'shadow-none bg-transparent text-(--lithos-text)',
          'data-[state=active]:border-(--lithos-accent)',
          'rounded-none',
        ],
        variant !== 'underline' && [
          triggerSizeStyles[size],
          'rounded-(--lithos-radius)',
          variant !== 'plain' && 'bg-(--lithos-surface) text-(--lithos-text)',
          'data-[state=active]:bg-(--lithos-accent) data-[state=active]:text-(--lithos-accent-text)',
        ],
        className
      )}
      {...rest}
    >
      {children}
    </Button>
  )
}

/**
 * Panel component that renders content when its associated tab trigger is active.
 */
export const TabsContent = ({ value, className, children, ...rest }: TabsContentProps) => {
  const { value: selectedValue, orientation } = useTabs()
  const isSelected = selectedValue === value

  if (!isSelected) return null

  return (
    <div
      role="tabpanel"
      data-state={isSelected ? 'active' : 'inactive'}
      className={cn(
        'border-2 border-(--lithos-border) bg-(--lithos-surface) p-6 text-(--lithos-text) rounded-(--lithos-radius)',
        'shadow-[8px_8px_0_0_var(--lithos-border)]',
        orientation === 'vertical' ? 'mt-0 flex-1 w-full' : 'mt-6',
        className
      )}
      {...rest}
    >
      {children}
    </div>
  )
}
