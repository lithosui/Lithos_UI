/**
 * @fileoverview Lithos UI BreadcrumbEllipsis component.
 * - Control button used to expand or collapse hidden items in truncated breadcrumb lists.
 */
import type { BreadcrumbEllipsisProps } from './breadcrumb.types'
import { mergeLabels } from '../../../core/utils/mergeLabels'
import { cn } from '../../../utils/cn'
import { Button } from '../Button'

const DEFAULT_ELLIPSIS_LABELS = {
  expand: 'Expand breadcrumb steps',
  collapse: 'Collapse breadcrumb steps',
}

/**
 * Ellipsis control button component for toggling hidden breadcrumb items in collapsible mode.
 *
 * @param props - Button properties including expansion state and click toggle handler. - {@link BreadcrumbEllipsisProps}
 * @returns Ellipsis button interactive component.
 */
export const BreadcrumbEllipsis = ({
  onClick,
  isExpanded,
  labels: labelsProp,
  className,
  children,
  ...rest
}: BreadcrumbEllipsisProps) => {
  const mergedLabels = mergeLabels(DEFAULT_ELLIPSIS_LABELS, labelsProp)
  const classes = cn('py-0.5 text-xs font-black select-none', className)

  return (
    <Button
      variant="outlined"
      intent="accent"
      onClick={onClick}
      aria-label={isExpanded ? mergedLabels.collapse : mergedLabels.expand}
      className={classes}
      {...rest}
    >
      {children ?? (isExpanded ? '‹‹' : '•••')}
    </Button>
  )
}
