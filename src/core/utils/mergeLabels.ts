import type { PartialLabels } from '../types'

/**
 * Merges component default UI/ARIA labels with optional partial overrides,
 * ignoring `undefined` values under `exactOptionalPropertyTypes`.
 */
export const mergeLabels = <T extends object>(defaults: T, ...overrides: Array<PartialLabels<T> | undefined>): T => {
  const result = { ...defaults }

  for (const override of overrides) {
    if (!override) continue
    for (const key of Object.keys(override) as Array<keyof T>) {
      const val = override[key]
      if (val !== undefined) {
        result[key] = val
      }
    }
  }

  return result
}
