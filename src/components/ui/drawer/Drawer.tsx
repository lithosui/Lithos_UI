/**
 * @fileoverview Lithos UI Drawer primitive.
 * - Renders temporary overlay drawer containers.
 * - Integrates accessibility features, popovers, portals, and gesture swipe interactions.
 */
import { useEffect, useRef, useMemo, useId, lazy, Suspense, isValidElement, cloneElement, type MouseEvent } from 'react'
import { mergeLabels } from '../../../core/utils/mergeLabels'
import { useControllableState } from '../../../core/hooks/useControllableState'
import { cn } from '../../../utils/cn'
import { Popover, PopoverTrigger, PopoverContent } from '../Popover'
import { FloatingPortal } from '@floating-ui/react'

import { DrawerContext } from './useDrawer'
import { DrawerHeader } from './DrawerHeader'
import { DrawerTitle } from './DrawerTitle'
import { DrawerBody } from './DrawerBody'
import { getDrawerClasses, getDuration } from './drawer.utils'
import type { DrawerLabels, DrawerProps } from './drawer.types'
import { useSwipe } from '../../../core/hooks/useSwipe'
import { DrawerIndicator } from './DrawerIndicator'
import { useMediaQuery } from '../../../core/hooks/useMediaQuery'

const Dialog = lazy(() => import('../Dialog').then((mod) => ({ default: mod.Dialog })))

const DEFAULT_LABELS: DrawerLabels = {
  indicator: 'Drag handle',
}

/**
 * Root overlay drawer component managing temporary slide-out panels, touch gestures, and responsive dialog fallback modes.
 *
 * @param props - Drawer configuration properties including placement, mode, transitions, and state callbacks. - {@link DrawerProps}
 * @returns Drawer portal container element.
 */
export const Drawer = ({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange: onOpenChangeProp,
  size = 'md',
  variant = 'outlined',
  mode = 'default',
  placement = mode === 'responsive' ? 'bottom' : 'right',
  transition = 'slide',
  transformOrigin,
  title,
  description,
  children,
  onEnter,
  onExit,
  className,
  backdropClass = 'bg-black/50',
  trigger,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy,
  transitionDuration = 150,
  swipeOnlyOnIndicator = false,
  allowSwipeOnContent = true,
  indicator = placement === 'bottom' || placement === 'top',
  indicatorLabel,
  labels: labelsProp,
  threshold = 100,
  ...rest
}: DrawerProps) => {
  const [open, setOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
    onChange: onOpenChangeProp,
  })
  const mergedLabels = mergeLabels(DEFAULT_LABELS, labelsProp)
  const resolvedIndicatorLabel = indicatorLabel ?? mergedLabels.indicator
  const isFirstRender = useRef(true)
  const isDesktop = useMediaQuery('(min-width: 768px)')

  const shouldRenderDialog = mode === 'responsive' && isDesktop

  const generatedTitleId = useId()
  const titleId = ariaLabelledBy ?? generatedTitleId
  const resolvedLabelledBy = ariaLabel ? undefined : titleId

  const activeDuration = getDuration(transitionDuration, open)
  const activeDurationMS = `${activeDuration}ms`

  const a11y = {
    role: 'dialog',
    'aria-label': ariaLabel,
    'aria-labelledby': resolvedLabelledBy,
    'aria-describedby': ariaDescribedBy ?? undefined,
  }

  const { handlers: swipeHandlers, style: swipeStyle } = useSwipe({
    placement,
    open,
    onDismiss: () => setOpen(false),
    threshold,
    allowSwipeOnContent,
  })

  const handleTarget = swipeOnlyOnIndicator ? undefined : swipeHandlers

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    if (open) {
      onEnter?.()
    } else {
      onExit?.()
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  useEffect(() => {
    if (shouldRenderDialog) return

    const originalStyle = window.getComputedStyle(document.body).overflow
    const originalPaddingRight = window.getComputedStyle(document.body).paddingRight

    if (open) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `calc(${originalPaddingRight} + ${scrollbarWidth}px)`
        document.body.style.setProperty('--removed-scrollbar-width', `${scrollbarWidth}px`)
      }
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.body.style.overflow = originalStyle
      document.body.style.paddingRight = originalPaddingRight
      document.body.style.removeProperty('--removed-scrollbar-width')
    }
  }, [open, shouldRenderDialog])

  const desktopTrigger = isValidElement(trigger)
    ? cloneElement(trigger, {
        onClick: (e: MouseEvent) => {
          ;(trigger.props as { onClick?: (e: MouseEvent) => void }).onClick?.(e)
          setOpen(true)
        },
      } as Record<string, unknown>)
    : trigger

  const contextValue = useMemo(
    () => ({
      open,
      onOpenChange: setOpen,
      mode,
      isDesktop,
      titleId,
    }),
    [open, setOpen, mode, isDesktop, titleId]
  )

  const contentBody =
    title !== undefined || description !== undefined ? (
      <>
        {title !== undefined && (
          <DrawerHeader>
            <DrawerTitle>{title}</DrawerTitle>
          </DrawerHeader>
        )}
        <DrawerBody>
          {description !== undefined && <p className="mt-0 mb-3 font-body opacity-80">{description}</p>}
          {children}
        </DrawerBody>
      </>
    ) : (
      children
    )

  if (shouldRenderDialog) {
    return (
      <DrawerContext.Provider value={contextValue}>
        {desktopTrigger}
        <Suspense fallback={null}>
          <Dialog open={open} onOpenChange={setOpen} size={size} variant={variant}>
            {contentBody}
          </Dialog>
        </Suspense>
      </DrawerContext.Provider>
    )
  }

  const isVertical = placement === 'top' || placement === 'bottom'
  const touchClass = isVertical ? 'touch-pan-y' : 'touch-pan-x'

  const contentClasses = cn(
    'fixed bg-(--lithos-surface) min-w-[unset] border-0 shadow-none rounded-none p-0 z-(--lithos-z-drawer) select-none',
    touchClass,

    // disable image & links native drags
    '[&_a]:select-none [&_img]:select-none [&_a]:[-webkit-user-drag:none] [&_img]:[-webkit-user-drag:none]',

    'transition-[translate,scale,opacity,transform] ease-out',
    getDrawerClasses(transition, placement, transformOrigin),
    className
  )

  return (
    <Popover matchTriggerWidth={false} open={open} onOpenChange={setOpen} size={size} variant={variant}>
      {trigger && <PopoverTrigger asChild>{trigger}</PopoverTrigger>}

      <DrawerContext.Provider value={contextValue}>
        <FloatingPortal>
          <div
            inert={!open ? true : undefined}
            className={cn('fixed inset-0 z-(--lithos-z-drawer)', open ? 'pointer-events-auto' : 'pointer-events-none')}
          >
            <div
              aria-hidden="true"
              onClick={() => setOpen(false)}
              className={cn(
                'absolute inset-0 transition-opacity ease-out z-(--lithos-z-overlay)',
                backdropClass,
                open ? 'opacity-100' : 'opacity-0'
              )}
              style={{ transitionDuration: activeDurationMS }}
            />

            <PopoverContent
              portaled={false}
              aria-modal="true"
              {...a11y}
              {...rest}
              {...handleTarget}
              style={{
                position: 'fixed',
                top: 'auto',
                transform: swipeStyle.transform ?? undefined,
                left: 'auto',
                transitionDuration: activeDurationMS,
                ...swipeStyle,
              }}
              className={contentClasses}
              transitionDuration={activeDuration}
            >
              {indicator && (
                <DrawerIndicator
                  aria-label={resolvedIndicatorLabel}
                  placement={placement}
                  swipeHandlers={swipeOnlyOnIndicator ? swipeHandlers : undefined}
                />
              )}

              <div data-scrollable className="flex flex-col h-full w-full overflow-y-auto overflow-x-hidden">
                {contentBody}
              </div>
            </PopoverContent>
          </div>
        </FloatingPortal>
      </DrawerContext.Provider>
    </Popover>
  )
}
