/**
 * @fileoverview Lithos UI CommandDialog component.
 * - Encapsulates the command palette inside a modal dialog container overlay.
 */
import { useControllableState } from '../../../core/hooks/useControllableState'
import { cn } from '../../../utils/cn'
import { Dialog } from '../Dialog'
import type { CommandDialogProps } from './command.types'

/**
 * Modal dialog wrapper component for displaying the command palette as an overlay.
 *
 * @param props - Dialog properties including open states, change handlers, and command children. - {@link CommandDialogProps}
 * @returns Modal dialog wrapper element.
 */
export const CommandDialog = ({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
  ...rest
}: CommandDialogProps) => {
  const [open, setOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      size="md"
      variant="outlined"
      className={cn(
        'p-0 overflow-hidden **:data-[slot=command]:border-0 **:data-[slot=command]:shadow-none **:data-[slot=command]:rounded-none',
        className
      )}
      {...rest}
    >
      {children}
    </Dialog>
  )
}
