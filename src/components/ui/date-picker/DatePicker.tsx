import { mergeLabels } from '../../../core/utils/mergeLabels'
import { useDatePicker, DEFAULT_DATE_PICKER_LABELS, DatePickerContext } from './useDatePicker'
import { DatePickerInput } from './DatePickerInput'
import { DatePickerContent } from './DatePickerContent'
import { DatePickerPresets } from './DatePickerPresets'
import { DatePickerRangeInputs } from './DatePickerRangeInputs'
import { DatePickerDualCalendar } from './DatePickerDualCalendar'
import { DatePickerActions } from './DatePickerActions'
import { Calendar } from '../calendar/Calendar'
import { isDateInputInvalid } from './date-picker.utils'
import { cn } from '../../../utils/cn'
import type { DatePickerProps } from './date-picker.types'
import type { CalendarProps, CalendarValue } from '../calendar/calendar.types'

export const DatePicker = ({
  children,
  display = 'single',
  variant = 'outlined',
  mode: propMode,
  value,
  defaultValue,
  onValueChange,
  open,
  defaultOpen = false,
  onOpenChange,
  placement = 'bottom-start',
  modal = false,
  closeOnSelect: propCloseOnSelect,
  locale,
  dateFormat = 'numeric',
  placeholder,
  disabled,
  invalid,
  required,
  size = 'md',
  clearable = false,
  showPresets = false,
  presets,
  showRangeInputs = false,
  showActions = false,
  portaled = true,
  minDate,
  maxDate,
  disabledDates,
  isDateDisabled,
  firstDayOfWeek = 0,
  month,
  defaultMonth,
  onMonthChange,
  yearRange,
  labels: labelsProp,
  className,
  onApply,
  onCancel,
  ref,
  ...rest
}: DatePickerProps) => {
  const isDual = display === 'dual'
  const mode = propMode ?? (isDual ? 'range' : 'single')
  const closeOnSelect = propCloseOnSelect ?? (isDual ? false : undefined)
  const mergedLabels = mergeLabels(DEFAULT_DATE_PICKER_LABELS, labelsProp)

  const datePicker = useDatePicker({
    mode,
    defaultOpen,
    placement,
    modal,
    closeOnSelect,
    dateFormat,
    ...(value !== undefined && { value }),
    ...(defaultValue !== undefined && { defaultValue }),
    ...(onValueChange !== undefined && { onValueChange }),
    ...(open !== undefined && { open }),
    ...(onOpenChange !== undefined && { onOpenChange }),
    ...(locale !== undefined && { locale }),
  })

  const calendarProps: CalendarProps = {
    size,
    mode,
    value: datePicker.value as CalendarValue,
    onValueChange: (next) => datePicker.setValue(next as CalendarValue),
    bordered: false,
    className: 'w-full',
    labels: {
      previousMonth: mergedLabels.previousMonth,
      nextMonth: mergedLabels.nextMonth,
    },
    ...(locale !== undefined && { locale }),
    ...(minDate !== undefined && { minDate }),
    ...(maxDate !== undefined && { maxDate }),
    ...(disabledDates !== undefined && { disabledDates }),
    ...(isDateDisabled !== undefined && { isDateDisabled }),
    ...(firstDayOfWeek !== undefined && { firstDayOfWeek }),
    ...(month !== undefined && { month }),
    ...(defaultMonth !== undefined && { defaultMonth }),
    ...(onMonthChange !== undefined && { onMonthChange }),
    ...(yearRange !== undefined && { yearRange }),
  }

  const isValueInvalid = isDateInputInvalid(datePicker.value)
  const isInvalid = Boolean(invalid || isValueInvalid)

  return (
    <DatePickerContext.Provider
      value={{
        ...datePicker,
        minDate,
        maxDate,
        disabled,
        invalid: isInvalid,
        required,
        size,
        variant,
        labels: mergedLabels,
      }}
    >
      <div ref={ref} className={cn('relative inline-block w-full', className)} {...rest}>
        {children ?? (
          <>
            <DatePickerInput
              size={size}
              variant={variant}
              clearable={clearable}
              dateFormat={dateFormat}
              {...(placeholder !== undefined && { placeholder })}
              {...(disabled !== undefined && { disabled })}
              {...(invalid !== undefined && { invalid })}
              {...(required !== undefined && { required })}
            />
            <DatePickerContent portaled={portaled}>
              {(isDual || showRangeInputs) && <DatePickerRangeInputs />}
              {showPresets && (
                <DatePickerPresets
                  {...(presets !== undefined && { presets })}
                  {...(isDual && { className: 'max-w-[500px]' })}
                />
              )}
              {isDual ? (
                <DatePickerDualCalendar
                  firstDayOfWeek={firstDayOfWeek}
                  {...(disabledDates !== undefined && { disabledDates })}
                  {...(isDateDisabled !== undefined && { isDateDisabled })}
                />
              ) : (
                <Calendar {...calendarProps} />
              )}
              {(isDual || showActions) && (
                <DatePickerActions
                  {...(onApply !== undefined && { onApply })}
                  {...(onCancel !== undefined && { onCancel })}
                />
              )}
            </DatePickerContent>
          </>
        )}
      </div>
    </DatePickerContext.Provider>
  )
}
