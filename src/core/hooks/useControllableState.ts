import { useCallback, useEffect, useRef, useState } from 'react'

export interface UseControllableStateOptions<T> {
  /** Controlled state value. When defined, external state drives the hook. */
  value?: T | undefined
  /** Initial state value used when operating uncontrolled. */
  defaultValue: T
  /** Callback invoked whenever state updates. */
  onChange?: ((value: T) => void) | undefined
}

/**
 * Manages controlled or uncontrolled component state uniformly across value, checkable, and overlay primitives.
 */
export const useControllableState = <T>({
  value: controlledValue,
  defaultValue,
  onChange,
}: UseControllableStateOptions<T>): [T, (next: T | ((prev: T) => T)) => void] => {
  const [uncontrolledValue, setUncontrolledValue] = useState<T>(defaultValue)
  const isControlled = controlledValue !== undefined
  const wasControlledRef = useRef(isControlled)
  const onChangeRef = useRef(onChange)

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  useEffect(() => {
    if (import.meta.env.DEV && wasControlledRef.current !== isControlled) {
      console.warn(
        `[Lithos UI] Component switched from ${wasControlledRef.current ? 'controlled' : 'uncontrolled'} to ${
          isControlled ? 'controlled' : 'uncontrolled'
        }. Pass either \`value\` or \`defaultValue\` consistently.`
      )
    }
    wasControlledRef.current = isControlled
  }, [isControlled])

  const currentValue = isControlled ? controlledValue : uncontrolledValue
  const currentValueRef = useRef(currentValue)
  useEffect(() => {
    currentValueRef.current = currentValue
  }, [currentValue])

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const resolvedNext = typeof next === 'function' ? (next as (prev: T) => T)(currentValueRef.current) : next

      if (!isControlled) {
        setUncontrolledValue(resolvedNext)
      }

      if (!Object.is(resolvedNext, currentValueRef.current)) {
        onChangeRef.current?.(resolvedNext)
      }
    },
    [isControlled]
  )

  return [currentValue, setValue]
}
