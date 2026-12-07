import type { ReactNode } from 'react'
import { usePresence } from '../hooks/usePresence'

export interface PresenceRenderProps {
  /** Current visual lifecycle state (`'open'` while entering/open, `'closed'` while exiting). */
  state: 'open' | 'closed'
  /** Callback ref to attach to the animated DOM element so exit events are observed. */
  ref: (node: HTMLElement | null) => void
}

export interface PresenceProps {
  /** Controls visibility/mounting of the child tree. */
  present: boolean
  /** Safety timeout (ms) if CSS exit animation/transition events fail to fire. @default 350 */
  fallbackDurationMs?: number | undefined
  /** Static nodes or a render function receiving `{ state, ref }`. */
  children: ReactNode | ((props: PresenceRenderProps) => ReactNode)
}

/**
 * Delays unmounting until CSS exit animations or transitions complete.
 */
export const Presence = ({ present, fallbackDurationMs, children }: PresenceProps) => {
  const { isMounted, state, ref } = usePresence({ present, fallbackDurationMs })

  if (!isMounted) return null

  return typeof children === 'function' ? children({ state, ref }) : children
}
