import { useState } from 'react'
import { Button } from './Button'
import { IconChevronLeft } from './icons/IconChevronLeft'
import { mergeLabels } from '../../core/utils/mergeLabels'
import { cn } from '../../utils/cn'
import type {
  ControllableProps,
  LabelsProps,
  LithosElementProps,
  LithosSize,
  LithosVariant,
  SizeProps,
  VariantProps,
} from '../../core/types'

/** Visual layout display styles supported by the pagination component. */
export type PaginationDisplay = 'classic' | 'dots' | 'bordered' | 'track' | 'compact' | 'progress'

/** Structural visual shell variant supported by pagination buttons. */
export type PaginationVariant = Extract<LithosVariant, 'solid' | 'outlined' | 'plain'>

/** Border radius shape configuration for the pagination buttons. */
export type PaginationShape = 'square' | 'pill'

/** Flex alignment layout position of the pagination control bar. */
export type PaginationPosition = 'left' | 'center' | 'right'

/** Size scale variant for the pagination buttons. */
export type PaginationSize = LithosSize

/** Overridable UI and screen-reader labels for `Pagination`. */
export interface PaginationLabels {
  nav: string
  first: string
  previous: string
  next: string
  last: string
  page: (page: number) => string
  status: (current: number, total: number) => string
}

const DEFAULT_LABELS: PaginationLabels = {
  nav: 'Pagination',
  first: 'First page',
  previous: 'Previous page',
  next: 'Next page',
  last: 'Last page',
  page: (page) => `Go to page ${page}`,
  status: (current, total) => `Page ${current} of ${total}`,
}

/** Props configuration interface for the `Pagination` component. */
export interface PaginationProps
  extends
    Omit<LithosElementProps<'nav'>, 'children' | 'onChange' | 'value' | 'defaultValue'>,
    ControllableProps<number>,
    VariantProps<PaginationVariant>,
    SizeProps<PaginationSize>,
    LabelsProps<PaginationLabels> {
  /** Total number of pages, not records. */
  count: number

  /** Structural layout display mode. @default 'classic' */
  display?: PaginationDisplay | undefined

  /** Border radius shape configuration for the pagination buttons. @default 'square' */
  shape?: PaginationShape | undefined

  /** Flex alignment layout position of the pagination control bar. @default 'left' */
  position?: PaginationPosition | undefined

  /** Displays fast backward/forward navigation controls that jump directly to the first or last page. @default true */
  showEdges?: boolean | undefined
}

const sizes = {
  sm: 'h-8 min-w-8 text-xs',
  md: 'h-10 min-w-10 text-sm',
  lg: 'h-12 min-w-12 text-base',
}

const positions = {
  left: 'justify-start rtl:justify-end',
  center: 'justify-center',
  right: 'justify-end rtl:justify-start',
}

const normalizeCount = (value: number) =>
  Number.isFinite(value) ? Math.max(0, Math.min(Number.MAX_SAFE_INTEGER, Math.floor(value))) : 0

const clampPage = (value: number, count: number) =>
  Math.min(Math.max(1, Number.isFinite(value) ? Math.floor(value) : 1), Math.max(1, count))

/** Two balanced page groups keep a single ellipsis centered while the current group slides. */
const pageItems = (page: number, count: number): (number | string)[] => {
  if (count <= 5) return Array.from({ length: count }, (_, index) => index + 1)

  if (page <= Math.floor(count / 2)) {
    const start = Math.max(1, page - 1)
    return [start, start + 1, 'ellipsis', count - 1, count]
  }

  const start = Math.min(page, count - 1)
  return [1, 2, 'ellipsis', start, start + 1]
}

const focus =
  'focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--lithos-text) motion-reduce:transition-none'

/**
 * Pagination component for navigating data sets across multiple page intervals.
 */
export const Pagination = ({
  count,
  value,
  defaultValue = 1,
  onValueChange,
  display = 'classic',
  variant = 'outlined',
  shape = 'square',
  position = 'left',
  size = 'md',
  showEdges = true,
  labels,
  className,
  ...rest
}: PaginationProps) => {
  const mergedLabels = mergeLabels(DEFAULT_LABELS, labels)
  const total = normalizeCount(count)
  const [internalPage, setInternalPage] = useState(() => clampPage(defaultValue, total))
  const current = clampPage(value ?? internalPage, total)
  if (value === undefined && current !== internalPage) setInternalPage(current)
  const items = pageItems(current, total)
  const displayedPage = total === 0 ? 0 : current
  const summaryOnly = display === 'compact' || display === 'progress'
  const flat = display === 'dots' || display === 'track'
  const radius = shape === 'pill' ? 'rounded-full' : 'rounded-none'

  const selectPage = (next: number) => {
    if (total === 0 || next < 1 || next > total || next === current) return
    if (value === undefined) setInternalPage(next)

    onValueChange?.(next)
  }

  const arrow = (direction: 'first' | 'previous' | 'next' | 'last') => {
    const backward = direction === 'first' || direction === 'previous'
    const fast = direction === 'first' || direction === 'last'
    const target = fast ? (backward ? 1 : total) : current + (backward ? -1 : 1)
    const label = mergedLabels[direction]

    return (
      <li className="m-1 flex shrink-0">
        <Button
          variant="plain"
          aria-label={label}
          disabled={total === 0 || (backward ? current === 1 : current === total)}
          onClick={() => selectPage(target)}
          className={cn('px-1', sizes[size], radius, focus)}
        >
          <span
            aria-hidden="true"
            className={cn('inline-flex', backward ? 'rtl:rotate-180' : 'rotate-180 rtl:rotate-0')}
          >
            <IconChevronLeft size={14} />
            {fast && <IconChevronLeft size={14} className="-ml-2" />}
          </span>
        </Button>
      </li>
    )
  }

  return (
    <nav
      aria-label={mergedLabels.nav}
      data-slot="pagination"
      className={cn('w-full min-w-0 text-(--lithos-text)', className)}
      {...rest}
    >
      <ul className={cn('flex flex-wrap items-center list-none p-0 -m-1', positions[position])}>
        {showEdges && arrow('first')}
        {arrow('previous')}
        {summaryOnly ? (
          <li className={cn('m-1 flex flex-wrap items-center font-mono font-bold tabular-nums', sizes[size])}>
            {display === 'progress' && (
              <span
                aria-hidden="true"
                className={cn(
                  'relative me-4 h-2 w-24 overflow-hidden border border-(--lithos-border) bg-(--lithos-surface)',
                  radius
                )}
              >
                <span
                  className={cn('absolute inset-y-0 start-0 bg-(--lithos-accent)', radius)}
                  style={{ width: `${total ? (current / total) * 100 : 0}%` }}
                />
              </span>
            )}
            <span aria-hidden="true" className="whitespace-nowrap px-1">
              <span className="font-black">{displayedPage}</span>
              <span className="mx-2 opacity-50">/</span>
              {total}
            </span>
          </li>
        ) : (
          items.map((item) => {
            const selected = item === current
            return (
              <li
                key={item}
                className={cn('relative m-1 flex shrink-0 items-center justify-center', display === 'track' && 'mx-0')}
              >
                {typeof item === 'number' ? (
                  <Button
                    variant={selected ? 'solid' : variant}
                    intent={selected ? 'accent' : 'default'}
                    aria-label={mergedLabels.page(item)}
                    aria-current={selected ? 'page' : undefined}
                    onClick={() => selectPage(item)}
                    className={cn(
                      'relative px-2 font-mono tabular-nums',
                      sizes[size],
                      radius,
                      focus,
                      flat && 'shadow-none hover:shadow-none active:translate-none',
                      selected &&
                        display !== 'dots' &&
                        display !== 'track' &&
                        'underline underline-offset-4 decoration-2',
                      display === 'bordered' && 'bg-(--lithos-surface) text-(--lithos-text)',
                      display === 'bordered' && selected && 'border-(--lithos-accent) ring-1 ring-(--lithos-accent)',
                      display === 'dots' && 'px-1 border-transparent bg-transparent text-(--lithos-text)',
                      display === 'track' && 'border-0 bg-transparent text-(--lithos-text)',
                      display === 'track' &&
                        selected &&
                        'after:absolute after:-bottom-0.5 after:inset-x-0 after:h-1 after:bg-(--lithos-accent)'
                    )}
                  >
                    {display === 'dots' ? (
                      <span
                        aria-hidden="true"
                        className={cn(
                          'block h-2 border border-(--lithos-border)',
                          radius,
                          selected ? 'w-5 bg-(--lithos-accent)' : 'w-2 bg-(--lithos-surface)'
                        )}
                      />
                    ) : (
                      item
                    )}
                  </Button>
                ) : (
                  <span
                    aria-hidden="true"
                    className={cn('inline-flex items-center justify-center px-2 font-bold leading-none', sizes[size])}
                  >
                    ···
                  </span>
                )}
              </li>
            )
          })
        )}
        {arrow('next')}
        {showEdges && arrow('last')}
      </ul>
      <span role="status" aria-atomic="true" className="sr-only">
        {mergedLabels.status(displayedPage, total)}
      </span>
    </nav>
  )
}
