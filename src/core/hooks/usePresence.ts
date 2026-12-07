import { useCallback, useEffect, useRef, useState } from 'react'

export interface UsePresenceOptions {
  /** Whether the target element should be visible/present. */
  present: boolean
  /** Safety timeout (ms) if CSS exit animation/transition events fail to fire. @default 350 */
  fallbackDurationMs?: number | undefined
}

const hasActiveCssMotion = (node: HTMLElement | null): boolean => {
  if (!node || typeof window === 'undefined') return false

  if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false
  }

  const style = window.getComputedStyle(node)
  const animDuration = parseFloat(style.animationDuration) || 0
  const hasAnimation = style.animationName !== '' && style.animationName !== 'none' && animDuration > 0
  const transDuration = parseFloat(style.transitionDuration) || 0
  return hasAnimation || transDuration > 0
}

/**
 * Coordinates mount and exit-animation unmounting for overlays and animated panels.
 */
export const usePresence = ({ present, fallbackDurationMs = 350 }: UsePresenceOptions) => {
  const [isExiting, setIsExiting] = useState(false)
  const [prevPresent, setPrevPresent] = useState(present)

  if (prevPresent !== present) {
    setPrevPresent(present)
    setIsExiting(!present)
  }

  const nodeRef = useRef<HTMLElement | null>(null)
  const setRef = useCallback((node: HTMLElement | null) => {
    nodeRef.current = node
  }, [])

  useEffect(() => {
    if (present || !isExiting) return undefined

    let cancelled = false
    const finishExit = () => {
      if (!cancelled) {
        setIsExiting(false)
      }
    }

    const node = nodeRef.current
    if (!hasActiveCssMotion(node)) {
      queueMicrotask(finishExit)
      return () => {
        cancelled = true
      }
    }

    const handleEnd = (event: Event) => {
      if (event.target === node) {
        finishExit()
      }
    }

    node?.addEventListener('animationend', handleEnd)
    node?.addEventListener('transitionend', handleEnd)
    const timerId = window.setTimeout(finishExit, fallbackDurationMs)

    return () => {
      cancelled = true
      node?.removeEventListener('animationend', handleEnd)
      node?.removeEventListener('transitionend', handleEnd)
      window.clearTimeout(timerId)
    }
  }, [present, isExiting, fallbackDurationMs])

  return {
    isMounted: present || isExiting,
    state: (present ? 'open' : 'closed') as 'open' | 'closed',
    ref: setRef,
  }
}
