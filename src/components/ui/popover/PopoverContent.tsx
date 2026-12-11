/**
 * @fileoverview Lithos UI popover floating surface primitive.
 * - Renders the floating popover body with neo-brutalist styling, focus trapping, and optional portaling.
 * - Automatically links to reference element dimensions and attaches ARIA attributes.
 */
import { useTransitionStatus, useMergeRefs, FloatingFocusManager, FloatingPortal } from '@floating-ui/react'
import { cn } from '../../../utils/cn'
import { usePopoverContext } from './usePopover'
import type { PopoverContentProps, PopoverVariant } from './popover.types'
import type { LithosSize } from '../../../core/types'

const popoverSizeStyles: Record<LithosSize, string> = {
  sm: 'p-2.5 text-xs',
  md: 'p-4 text-sm',
  lg: 'p-5 text-base',
}

const popoverVariantStyles: Record<PopoverVariant, string> = {
  outlined: 'bg-(--lithos-surface) text-(--lithos-text)',
  solid: 'bg-(--lithos-text) text-(--lithos-bg)',
}

/**
 * Floating surface panel component rendering popover content with transitions and portaling.
 *
 * @param props - Content properties including portaling toggles, transition durations, and custom classes. - {@link PopoverContentProps}
 * @returns Floating container element or null if unmounted.
 */
export const PopoverContent = ({
  style,
  className,
  portaled = true,
  ref: propRef,
  transitionDuration = 0,
  focusManager = true,
  ...props
}: PopoverContentProps) => {
  const {
    context: floatingContext,
    floatingStyles,
    labelId,
    descriptionId,
    refs,
    getFloatingProps,
    modal,
    size,
    variant,
  } = usePopoverContext()
  const ref = useMergeRefs([refs.setFloating, propRef])

  const { isMounted, status } = useTransitionStatus(floatingContext, {
    duration: transitionDuration,
  })

  if (!isMounted) return null

  const surface = (
    <div
      ref={ref}
      style={{ ...floatingStyles, ...style }}
      data-status={status}
      aria-labelledby={labelId}
      aria-describedby={descriptionId}
      className={cn(
        'z-(--lithos-z-popover) min-w-40 border-2 border-(--lithos-border) shadow-[4px_4px_0_0_var(--lithos-shadow)] outline-none rounded-(--lithos-radius)',
        popoverSizeStyles[size],
        popoverVariantStyles[variant],
        className
      )}
      {...getFloatingProps(props)}
    >
      {props.children}
    </div>
  )

  const content = focusManager ? (
    <FloatingFocusManager context={floatingContext} modal={modal}>
      {surface}
    </FloatingFocusManager>
  ) : (
    surface
  )

  if (!portaled) return content

  return <FloatingPortal>{content}</FloatingPortal>
}
