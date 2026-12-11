/**
 * @fileoverview Lithos UI tooltip primitive.
 * - Wraps Popover to reuse floating placement, hover delay, and overlay state management.
 * - Supports both compound `TooltipTrigger`/`TooltipContent` and shorthand `content` prop.
 */
import { isValidElement, useRef, useMemo, type ReactNode, type RefObject } from 'react'
import { Popover, usePopoverContext } from '../Popover'
import { TooltipContext } from './useTooltip'
import { TooltipTrigger } from './TooltipTrigger'
import { TooltipContent } from './TooltipContent'
import { flip, arrow } from '@floating-ui/react'
import type { TooltipIntent, TooltipProps, TooltipVariant } from './tooltip.types'
import type { LithosSize } from '../../../core/types'

interface TooltipProviderProps {
  arrowRef: RefObject<SVGSVGElement | null>
  size: LithosSize
  variant: TooltipVariant
  intent: TooltipIntent
  children: ReactNode
}

const TooltipProvider = ({ arrowRef, size, variant, intent, children }: TooltipProviderProps) => {
  const { open, setOpen } = usePopoverContext()

  const value = useMemo(
    () => ({
      open,
      setOpen,
      arrowRef,
      size,
      variant,
      intent,
    }),
    [open, setOpen, arrowRef, size, variant, intent]
  )

  return <TooltipContext.Provider value={value}>{children}</TooltipContext.Provider>
}

const TooltipRoot = ({
  children,
  content,
  size = 'md',
  variant = 'solid',
  intent = 'default',
  offset: consumerOffset = 4,
  placement = 'top',
  click = false,
  dismiss = { referencePress: true },
  ...rest
}: TooltipProps) => {
  const arrowRef = useRef<SVGSVGElement | null>(null)

  const tooltipMiddlewares = useMemo(
    () => [flip({ fallbackAxisSideDirection: 'start' }), arrow({ element: arrowRef })],
    []
  )

  return (
    <Popover
      placement={placement}
      offset={consumerOffset + 8}
      matchTriggerWidth={false}
      middlewares={tooltipMiddlewares}
      click={click}
      dismiss={dismiss}
      size={size}
      variant={variant}
      {...rest}
      hover={{ move: false }}
      role="tooltip"
    >
      <TooltipProvider arrowRef={arrowRef} size={size} variant={variant} intent={intent}>
        {content !== undefined ? (
          <>
            <TooltipTrigger asChild={isValidElement(children)}>{children}</TooltipTrigger>
            <TooltipContent>{content}</TooltipContent>
          </>
        ) : (
          children
        )}
      </TooltipProvider>
    </Popover>
  )
}

export const Tooltip = ({ children, ...rest }: TooltipProps) => <TooltipRoot {...rest}>{children}</TooltipRoot>
