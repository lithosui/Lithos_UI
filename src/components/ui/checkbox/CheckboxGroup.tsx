/**
 * @fileoverview Lithos UI CheckboxGroup container component.
 * - Acts as a context provider for multi-select checkboxes, handling state array updates and horizontal/vertical layouts.
 */
import { useId } from 'react'
import { cn } from '../../../utils/cn'
import { useControllableState } from '../../../core/hooks/useControllableState'
import type { CheckboxGroupProps } from './checkbox.types'
import { CheckboxGroupContext } from './useCheckboxGroup'

/**
 * Group container component managing controlled and uncontrolled multi-select checkbox state coordination.
 */
export const CheckboxGroup = ({
  value: controlledValue,
  defaultValue = [],
  onValueChange,
  label,
  description,
  orientation = 'vertical',
  disabled = false,
  name,
  className,
  children,
}: CheckboxGroupProps) => {
  const groupId = useId()
  const labelId = `${groupId}-label`
  const [value, setValue] = useControllableState({
    value: controlledValue,
    defaultValue,
    onChange: onValueChange,
  })

  const onToggleValue = (item: string) => {
    setValue((prev) => (prev.includes(item) ? prev.filter((v) => v !== item) : [...prev, item]))
  }

  const isHorizontal = orientation === 'horizontal'

  return (
    <div role="group" aria-labelledby={label ? labelId : undefined} className={cn('flex flex-col', className)}>
      {label && (
        <span id={labelId} className="mb-2 font-black uppercase tracking-tight text-sm">
          {label}
        </span>
      )}
      {description && <span className="mb-3 text-xs font-body opacity-70">{description}</span>}

      <div
        className={cn(
          'flex',
          isHorizontal ? 'flex-row flex-wrap [&>*:not(:first-child)]:ml-4' : 'flex-col [&>*:not(:first-child)]:mt-2'
        )}
      >
        <CheckboxGroupContext.Provider value={{ value, onToggleValue, disabled, name }}>
          {children}
        </CheckboxGroupContext.Provider>
      </div>
    </div>
  )
}
