/**
 * @fileoverview Lithos UI CustomDialog composite component.
 * - Pre-composed action prompt layout combining Dialog, Header, Title, Body, and Footer for confirmation and destructive flows.
 */
import { mergeLabels } from '../../../core/utils/mergeLabels'
import { useControllableState } from '../../../core/hooks/useControllableState'
import type { CustomDialogLabels, CustomDialogProps } from './dialog.types'
import { DialogHeader } from './DialogHeader'
import { DialogBody } from './DialogBody'
import { DialogFooter } from './DialogFooter'
import { Dialog } from './Dialog'
import { DialogTitle } from './DialogTitle'
import { Button } from '../Button'

const DEFAULT_LABELS: CustomDialogLabels = {
  action: 'Confirm',
  cancel: 'Cancel',
}

/**
 * Flexible cancel/action composition of Dialog.
 * Exposes offset shadow and button styling for custom prompts like destructive deletes.
 *
 * @param props - Composite dialog configuration properties including titles, messages, and action callbacks. - {@link CustomDialogProps}
 * @returns Pre-composed dialog element.
 */
export const CustomDialog = ({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  onAction,
  title,
  message,
  labels: labelsProp,
  buttonVariant = 'solid',
  buttonColor,
  icon,
  ...rest
}: CustomDialogProps) => {
  const [open, setOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })
  const mergedLabels = mergeLabels(DEFAULT_LABELS, labelsProp)

  return (
    <Dialog {...rest} open={open} onOpenChange={setOpen}>
      <DialogHeader icon={icon}>
        <DialogTitle>{title}</DialogTitle>
      </DialogHeader>
      <DialogBody>{typeof message === 'string' ? <p className="m-0 font-body">{message}</p> : message}</DialogBody>
      <DialogFooter>
        <Button variant="plain" onClick={() => setOpen(false)} className="mr-2">
          {mergedLabels.cancel}
        </Button>
        <Button onClick={onAction} variant={buttonVariant} color={buttonColor}>
          {mergedLabels.action}
        </Button>
      </DialogFooter>
    </Dialog>
  )
}
