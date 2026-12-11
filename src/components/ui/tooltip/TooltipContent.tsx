/**
 * @fileoverview Lithos UI tooltip content overlay.
 * - Wraps PopoverContent to inherit entry/exit animations and positioning logic.
 * - Applies size, typography, and color token variants (`solid`, `outlined`) + intent (`default`, `accent`).
 */
import { FloatingArrow } from '@floating-ui/react'
import { cn } from '../../../utils/cn'
import { useTooltip } from './useTooltip'
import { useContext } from 'react'
import { PopoverContent, usePopoverContext } from '../Popover'
import type { TooltipContentProps, TooltipIntent, TooltipVariant } from './tooltip.types'
import type { LithosSize } from '../../../core/types'
import { ThemeContext } from '../../../core/ThemeProviderContext'

const sizeStyles: Record<LithosSize, string> = {
  sm: 'px-2 py-1 text-xs',
  md: 'px-3 py-1.5 text-sm',
  lg: 'px-4 py-2 text-base',
}

const getVariantAppearance = (variant: TooltipVariant, intent: TooltipIntent) => {
  if (variant === 'outlined') {
    return {
      container: 'bg-(--lithos-surface) text-(--lithos-text) border-(--lithos-border)',
      fill: 'var(--lithos-surface)',
      stroke: 'var(--lithos-border)',
    }
  }
  if (intent === 'accent') {
    return {
      container: 'bg-(--lithos-accent) text-(--lithos-accent-text) border-(--lithos-border)',
      fill: 'var(--lithos-accent)',
      stroke: 'var(--lithos-border)',
    }
  }
  return {
    container: 'bg-(--lithos-text) text-(--lithos-bg) border-(--lithos-bg)',
    fill: 'var(--lithos-text)',
    stroke: 'var(--lithos-bg)',
  }
}

export const TooltipContent = ({
  className,
  size: sizeProp,
  variant: variantProp,
  intent: intentProp,
  children,
  ...rest
}: TooltipContentProps) => {
  const { context, placement } = usePopoverContext()
  const { arrowRef, size: ctxSize, variant: ctxVariant, intent: ctxIntent } = useTooltip()
  const theme = useContext(ThemeContext)
  const radius = theme?.radius ?? 0

  const resolvedSize = sizeProp ?? ctxSize
  const resolvedVariant = variantProp ?? ctxVariant
  const resolvedIntent = intentProp ?? ctxIntent
  const appearance = getVariantAppearance(resolvedVariant, resolvedIntent)

  const isHorizontal = placement === 'left' || placement === 'right'
  const noSharpRadius = radius >= 4

  return (
    <PopoverContent
      focusManager={false}
      className={cn('min-w-[unset] font-bold', sizeStyles[resolvedSize], appearance.container, className)}
      {...rest}
    >
      {children}
      <FloatingArrow
        ref={arrowRef}
        context={context}
        fill={appearance.fill}
        stroke={appearance.stroke}
        strokeWidth={2}
        style={
          isHorizontal && noSharpRadius
            ? {
                [placement]: `calc(100% - 4px)`,
              }
            : undefined
        }
      />
    </PopoverContent>
  )
}
