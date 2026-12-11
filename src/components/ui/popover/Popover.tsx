/**
 * @fileoverview Lithos UI popover root container primitive.
 * - Instantiates the popover state via `usePopover` and exposes it down the tree through Context.
 * - Supports both compound subcomponents and progressive-disclosure `trigger` shorthand.
 */
import { isValidElement } from 'react'
import { usePopover, PopoverContext } from './usePopover'
import { PopoverTrigger } from './PopoverTrigger'
import { PopoverContent } from './PopoverContent'
import type { PopoverProps } from './popover.types'

/**
 * Root container component for popovers, instantiating floating context state and managing modal options.
 *
 * @param props - Popover options and child elements. - {@link PopoverProps}
 * @returns Popover context provider element.
 */
export const Popover = ({ trigger, children, modal = false, ...restOptions }: PopoverProps) => {
  const popover = usePopover({ modal, ...restOptions })

  return (
    <PopoverContext.Provider value={popover}>
      {trigger !== undefined ? (
        <>
          <PopoverTrigger asChild={isValidElement(trigger)}>{trigger}</PopoverTrigger>
          <PopoverContent>{children}</PopoverContent>
        </>
      ) : (
        children
      )}
    </PopoverContext.Provider>
  )
}
