import { DatePicker } from './DatePicker'
import type { DatePickerProps } from './date-picker.types'

export const DateRangePicker = (props: Omit<DatePickerProps, 'display'>) => {
  return <DatePicker display="dual" {...props} />
}
