/**
 * @fileoverview Lithos UI accordion primitive.
 * - Dual-mode state architecture: works seamlessly as an uncontrolled/standalone item via local state, or co-op inside `AccordionGroup` via Context API.
 * - Dynamic shadow offset shifts from 2px to 4px on open state to retain hard geometry.
 */
import { useId, createContext, useContext, type ReactNode } from 'react'
import { Button } from './Button'
import { Collapse } from '../../core/components/Collapse'
import { useControllableState } from '../../core/hooks/useControllableState'
import { mergeLabels } from '../../core/utils/mergeLabels'
import { cn, type LithosClass } from '../../utils/cn'
import type {
  ControllableProps,
  LabelsProps,
  LithosElementProps,
  LithosSize,
  LithosVariant,
  OverlayProps,
  SizeProps,
  VariantProps,
} from '../../core/types'
import { IconChevronUp } from './icons/IconChevronUp'

/** Context payload provided by `AccordionGroup` to manage accordion state across multiple items. */
export interface AccordionContextType {
  /** Toggles the open/closed state of a specific accordion item by its identifier. */
  toggleItem: (item: string) => void
  /** Checks whether a specific accordion item is currently expanded. */
  isItemOpen: (value: string) => boolean
}

export interface AccordionClasses {
  container?: LithosClass
  header?: LithosClass
  content?: LithosClass
}

/** Visual shell variants supported by Accordion. */
export type AccordionVariant = Extract<LithosVariant, 'solid' | 'outlined' | 'plain'>

/** Overridable ARIA labels for Accordion toggle icon. */
export interface AccordionLabels {
  expand: string
  collapse: string
}

const DEFAULT_LABELS: AccordionLabels = {
  expand: 'Expand',
  collapse: 'Collapse',
}

/** Props for the `Accordion` component. */
export interface AccordionProps
  extends
    Omit<LithosElementProps<'div'>, 'title'>,
    OverlayProps,
    SizeProps<LithosSize>,
    VariantProps<AccordionVariant>,
    LabelsProps<AccordionLabels> {
  /** Content displayed inside the accordion header trigger. */
  title: ReactNode

  /** Custom CSS class names applied to internal structural slots. */
  classes?: AccordionClasses | undefined

  /** Unique identifier for the item when wrapped within an `AccordionGroup`. */
  value?: string | undefined

  /** Disables interaction on this accordion item. @default false */
  disabled?: boolean | undefined
}

/** Props for the `AccordionGroup` component. */
export interface AccordionGroupProps
  extends Omit<LithosElementProps<'div'>, 'value' | 'defaultValue'>, ControllableProps<string | string[]> {
  /** Allows multiple accordion items to remain open simultaneously. @default false */
  allowMultiple?: boolean | undefined
}

const AccordionContext = createContext<AccordionContextType | null>(null)

const normalizeInitialGroupValue = (allowMultiple: boolean, defaultValue?: string | string[]): string | string[] => {
  if (allowMultiple) {
    if (Array.isArray(defaultValue)) return defaultValue
    return defaultValue ? [defaultValue] : []
  }
  return typeof defaultValue === 'string' ? defaultValue : ''
}

/**
 * Container component that coordinates state across multiple `Accordion` items.
 */
export const AccordionGroup = ({
  allowMultiple = false,
  children,
  value: controlledValue,
  defaultValue,
  onValueChange,
  className,
  ...rest
}: AccordionGroupProps) => {
  const [activedValues, setActivedValues] = useControllableState<string | string[]>({
    value: controlledValue,
    defaultValue: normalizeInitialGroupValue(allowMultiple, defaultValue),
    onChange: onValueChange,
  })

  const toggleItem = (value: string) => {
    setActivedValues((current) => {
      if (allowMultiple) {
        const list = Array.isArray(current) ? current : []
        return list.includes(value) ? list.filter((item) => item !== value) : [...list, value]
      }

      return current === value ? '' : value
    })
  }

  const isItemOpen = (value: string) => {
    if (allowMultiple) {
      return Array.isArray(activedValues) && activedValues.includes(value)
    }

    return activedValues === value
  }

  const containerClass = cn('flex flex-col items-center', className)

  return (
    <AccordionContext.Provider value={{ toggleItem, isItemOpen }}>
      <div className={containerClass} {...rest}>
        {children}
      </div>
    </AccordionContext.Provider>
  )
}

const sizeClasses: Record<LithosSize, { header: string; content: string }> = {
  sm: { header: 'text-base p-2', content: 'p-3 text-sm' },
  md: { header: 'text-lg p-3', content: 'p-4' },
  lg: { header: 'text-xl p-4', content: 'p-5 text-lg' },
}

const variantClasses: Record<AccordionVariant, string> = {
  outlined: 'border-2 border-(--lithos-border) bg-(--lithos-surface) shadow-[2px_2px_0_0_var(--lithos-shadow)]',
  solid: 'border-2 border-(--lithos-border) bg-(--lithos-bg) shadow-[2px_2px_0_0_var(--lithos-shadow)]',
  plain: 'border-0 border-b-2 border-(--lithos-border) bg-transparent shadow-none rounded-none',
}

const defaultClasses = {
  container: 'w-full self-start duration-75 ease-out transition-shadow rounded-(--lithos-radius) overflow-hidden',
  content: 'min-h-0 overflow-hidden font-body',
  header: 'justify-between text-start rounded-none',
}

/**
 * An expandable/collapsible content disclosure panel supporting controlled, uncontrolled, and grouped modes.
 */
export const Accordion = ({
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
  size = 'md',
  variant = 'outlined',
  disabled = false,
  labels,
  children,
  title,
  value,
  classes = {},
  className,
  ...rest
}: AccordionProps) => {
  const context = useContext(AccordionContext)
  const mergedLabels = mergeLabels(DEFAULT_LABELS, labels)

  const [isOpenLocal, setIsOpenLocal] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })

  const isOpen =
    controlledOpen !== undefined ? controlledOpen : context && value ? context.isItemOpen(value) : isOpenLocal
  const isGrouped = !!context

  const handleToggle = () => {
    if (disabled) return
    if (context && value && controlledOpen === undefined) {
      context.toggleItem(value)
      return
    }

    setIsOpenLocal((prev) => !prev)
  }

  const label = isOpen ? mergedLabels.collapse : mergedLabels.expand
  const iconRotation = !isOpen ? 'rotate-180' : 'rotate-0'
  const sizing = sizeClasses[size]

  const containerClass = cn(
    defaultClasses.container,
    variantClasses[variant],
    isOpen && variant !== 'plain' && 'shadow-[4px_4px_0_0_var(--lithos-shadow)] h-auto',
    isGrouped && 'mt-4',
    classes.container,
    className
  )

  const generatedId = useId()
  const itemId = value || generatedId
  const buttonId = `accordion-button-${itemId}`
  const contentId = `accordion-content-${itemId}`

  return (
    <div className={containerClass} {...rest}>
      <h3 className="m-0 p-0 antialiased">
        <Button
          className={cn(
            defaultClasses.header,
            sizing.header,
            classes.header,
            'translate-x-0 translate-y-0 active:translate-x-0 active:translate-y-0'
          )}
          id={buttonId}
          aria-expanded={isOpen}
          aria-controls={contentId}
          disabled={disabled}
          onClick={handleToggle}
          variant="plain"
          fullWidth
        >
          <span>{title}</span>
          <div className="ml-2 w-4 min-w-4">
            <IconChevronUp className={`max-w-full h-auto ${iconRotation}`} title={label} />
          </div>
        </Button>
      </h3>

      <Collapse open={isOpen} className="duration-75 ease-out">
        <div
          className={cn(defaultClasses.content, sizing.content, classes.content)}
          aria-hidden={!isOpen}
          id={contentId}
          role="region"
          aria-labelledby={buttonId}
        >
          {children}
        </div>
      </Collapse>
    </div>
  )
}
