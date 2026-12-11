import type { ReactNode } from 'react'
import type { LithosElementProps } from '../types'
import { cn } from '../../utils/cn'

export interface CollapseProps extends LithosElementProps<'div'> {
  /** Controls whether the collapsible region is expanded. */
  open: boolean
  /** Region contents. */
  children: ReactNode
}

/**
 * Accessible CSS-grid collapsible container that animates height without hardcoded pixel heights
 * and respects `prefers-reduced-motion`.
 */
export const Collapse = ({ open, children, className, ref, ...props }: CollapseProps) => {
  return (
    <div
      ref={ref}
      data-state={open ? 'open' : 'closed'}
      aria-hidden={!open || undefined}
      className={cn(
        'grid transition-[grid-template-rows,opacity] duration-(--lithos-duration-normal) ease-(--lithos-ease-smooth) motion-reduce:transition-none',
        open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none',
        className
      )}
      {...props}
    >
      <div className="overflow-hidden">{children}</div>
    </div>
  )
}
