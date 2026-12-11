/**
 * @fileoverview Lithos UI modal/dialog primitive wrapper component.
 * - Manages focus trapping, portal rendering, background scroll locking, exit presence, and Escape/backdrop dismissal.
 * - Supports both compound subcomponents (`DialogHeader`, `DialogBody`, `DialogFooter`) and shorthand props (`trigger`, `title`, `description`, `footer`).
 */
import { cloneElement, isValidElement, useCallback, useEffect, useId, useRef, type MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import { mergeLabels } from '../../../core/utils/mergeLabels'
import { useControllableState } from '../../../core/hooks/useControllableState'
import { useFocusTrap } from '../../../core/hooks/useFocusTrap'
import { usePresence } from '../../../core/hooks/usePresence'
import { cn } from '../../../utils/cn'
import { colors } from '../../../utils/colors'
import { Button } from '../Button'
import { DialogBody } from './DialogBody'
import { DialogFooter } from './DialogFooter'
import { DialogHeader } from './DialogHeader'
import { DialogTitle } from './DialogTitle'
import type { DialogSize, DialogVariant, DialogProps, DialogLabels } from './dialog.types'
import { DialogContext } from './useDialog'

const DEFAULT_LABELS: DialogLabels = {
  closeDialog: 'Close dialog',
}

const sizeClass: Record<DialogSize, string> = {
  sm: 'max-w-sm', // 384px
  md: 'max-w-lg', // 512px
  lg: 'max-w-2xl', // 672px
  xl: 'max-w-4xl', // 896px
}

const variantClass: Record<DialogVariant, string> = {
  outlined:
    'bg-(--lithos-surface) text-(--lithos-text) border-2 border-(--lithos-border) shadow-[6px_6px_0_0_var(--lithos-shadow)]',
  solid: 'bg-(--lithos-surface) text-(--lithos-text) border-2 border-(--lithos-border)',
  plain: '',
}

/**
 * Root modal dialog overlay component rendering content inside a portal with focus trapping and accessibility support.
 *
 * @param props - Dialog container configuration properties including open state, sizing, variants, and close handlers. - {@link DialogProps}
 * @returns Dialog portal container element or null if closed.
 */
export const Dialog = ({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  variant = 'outlined',
  intent = 'default',
  size = 'md',
  offsetColor,
  scrollable = false,
  initialFocusRef,
  trigger,
  title,
  description,
  footer,
  labels: labelsProp,
  className,
  children,
  style,
  ref,
  ...rest
}: DialogProps) => {
  const [open, setOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })
  const mergedLabels = mergeLabels(DEFAULT_LABELS, labelsProp)
  const panelRef = useRef<HTMLDivElement | null>(null)
  const titleId = useId()
  const { isMounted, state: presenceState, ref: presenceRef } = usePresence({ present: open })

  const handleClose = useCallback(() => {
    setOpen(false)
  }, [setOpen])

  useFocusTrap({ containerRef: panelRef, active: open, initialFocusRef })

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, handleClose])

  // locks background scroll for the lifetime of the overlay
  // compensates with padding-right so the removed scrollbar doesn't shift page content
  useEffect(() => {
    if (!open) return

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    const previousOverflow = document.body.style.overflow
    const previousPaddingRight = document.body.style.paddingRight

    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
      document.body.style.setProperty('--removed-scrollbar-width', `${scrollbarWidth}px`)
    }

    return () => {
      document.body.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPaddingRight
      document.body.style.removeProperty('--removed-scrollbar-width')
    }
  }, [open])

  const triggerElement =
    trigger === undefined ? null : isValidElement(trigger) ? (
      cloneElement(trigger, {
        onClick: (event: MouseEvent) => {
          ;(trigger.props as { onClick?: (e: MouseEvent) => void }).onClick?.(event)
          setOpen(true)
        },
      } as Record<string, unknown>)
    ) : (
      <Button type="button" onClick={() => setOpen(true)}>
        {trigger}
      </Button>
    )

  const intentColor = intent !== 'default' ? (intent === 'accent' ? 'var(--lithos-accent)' : colors[intent]) : undefined
  const shadowColor = offsetColor ?? intentColor

  const classes = cn(
    'relative w-full flex flex-col max-h-[calc(100vh-2rem)] overflow-hidden animate-[brutalist-pop_0.15s_ease-out] rounded-(--lithos-radius)',
    sizeClass[size],
    variantClass[variant],
    className
  )

  const hasShorthandBody = title !== undefined || description !== undefined || footer !== undefined

  const renderedChildren = hasShorthandBody ? (
    <>
      {title !== undefined && (
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
      )}
      <DialogBody>
        {description !== undefined && <p className="mt-0 mb-3 font-body opacity-80">{description}</p>}
        {children}
      </DialogBody>
      {footer !== undefined && <DialogFooter>{footer}</DialogFooter>}
    </>
  ) : (
    children
  )

  return (
    <>
      {triggerElement}
      {isMounted &&
        typeof document !== 'undefined' &&
        createPortal(
          <DialogContext.Provider value={{ onClose: handleClose, titleId, scrollable, labels: mergedLabels }}>
            <div className={cn('fixed inset-0 flex items-center justify-center p-4 sm:p-6 z-(--lithos-z-modal)')}>
              <div
                className="absolute inset-0 bg-black/60 animate-[fade-in_0.15s_ease-out]"
                onClick={handleClose}
                aria-hidden="true"
              />

              <div
                ref={(node: HTMLDivElement | null) => {
                  panelRef.current = node
                  presenceRef(node)
                  if (typeof ref === 'function') ref(node)
                  else if (ref) ref.current = node
                }}
                role={intent === 'danger' ? 'alertdialog' : 'dialog'}
                aria-modal="true"
                aria-labelledby={titleId}
                data-state={presenceState}
                tabIndex={-1}
                className={classes}
                style={{
                  ...(intentColor && variant !== 'plain' ? { borderColor: intentColor } : {}),
                  ...(shadowColor && variant === 'outlined' ? { boxShadow: `6px 6px 0px 0px ${shadowColor}` } : {}),
                  ...style,
                }}
                {...rest}
              >
                {renderedChildren}
              </div>
            </div>
          </DialogContext.Provider>,
          document.body
        )}
    </>
  )
}
