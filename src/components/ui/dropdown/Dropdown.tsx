/**
 * @fileoverview Lithos UI Dropdown root primitive.
 * - Wraps the low-level `Popover` provider to manage open state and floating context.
 * - Supports both compound composition and shorthand `trigger` rendering.
 */
import { isValidElement, useMemo, type ReactNode } from 'react'
import { mergeLabels } from '../../../core/utils/mergeLabels'
import { Popover } from '../Popover'
import { DropdownContext } from './useDropdown'
import { DropdownTrigger } from './DropdownTrigger'
import { DropdownContent } from './DropdownContent'
import { usePopoverContext } from '../popover/usePopover'
import type { DropdownLabels, DropdownProps } from './dropdown.types'

const DEFAULT_LABELS: DropdownLabels = {
  menu: 'Actions',
}

const DropdownRoot = ({ placement = 'bottom-end', ...props }: DropdownProps) => (
  <Popover {...props} trigger={undefined} placement={placement} role="menu" />
)

const DropdownProvider = ({ children }: { children: ReactNode }) => {
  const { open, setOpen, refs } = usePopoverContext()

  const value = useMemo(
    () => ({
      open,
      close: () => setOpen(false),
      toggle: () => setOpen(!open),
      triggerRef: refs.reference,
    }),
    [open, refs.reference, setOpen]
  )

  return <DropdownContext.Provider value={value}>{children}</DropdownContext.Provider>
}

/**
 * Root container component for dropdown menus, establishing popover positioning and menu contexts.
 *
 * @param props - Dropdown configuration properties and child menu components. - {@link DropdownProps}
 * @returns Dropdown root wrapper element.
 */
export const Dropdown = ({ trigger, labels: labelsProp, children, ...props }: DropdownProps) => {
  const mergedLabels = mergeLabels(DEFAULT_LABELS, labelsProp)

  return (
    <DropdownRoot {...props}>
      <DropdownProvider>
        {trigger !== undefined ? (
          <>
            <DropdownTrigger asChild={isValidElement(trigger)}>{trigger}</DropdownTrigger>
            <DropdownContent aria-label={mergedLabels.menu}>{children}</DropdownContent>
          </>
        ) : (
          children
        )}
      </DropdownProvider>
    </DropdownRoot>
  )
}

/** Standardized CSS class string enforcing consistent interactive hover, focus, and disabled states across menu items. */
export const menuItemClass =
  'w-full justify-start text-start select-none rounded-(--lithos-radius) relative text-sm hover:bg-(--lithos-accent)/10 focus:bg-(--lithos-accent)/10 outline-none active:translate-none disabled:pointer-events-none disabled:opacity-50'
