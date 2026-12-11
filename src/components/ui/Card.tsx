/**
 * @fileoverview Lithos UI card primitive.
 * - Root renders raw `children` with no flex/grid imposed and no padding, so `CardImage` can bleed edge-to-edge.
 * - `CardContent`/`CardFooter` own their own padding; stack spacing between them is margin-based, never `gap`.
 * - Hard geometry: fixed-offset shadow always shows; `hover:translate` lift is opt-in via `interactive`, not forced on every Card.
 */
import { createContext, useContext } from 'react'
import { cn } from '../../utils/cn'
import type {
  IntentProps,
  LithosElementProps,
  LithosIntent,
  LithosSize,
  LithosVariant,
  SizeProps,
  VariantProps,
} from '../../core/types'

/** Visual styling variant for the card component. */
export type CardVariants = LithosVariant

/** Semantic tone intent for the card component. */
export type CardIntent = Extract<LithosIntent, 'default' | 'accent'>

/** Enables interactive hover effects. */
export type CardInteractive = boolean | 'elevate'

/** Internal padding spacing scale. */
export type CardSpacing = LithosSize

const CardSizeContext = createContext<LithosSize>('md')

/** Props for the root `Card` container component. */
export interface CardProps
  extends LithosElementProps<'div'>, SizeProps<CardSpacing>, VariantProps<CardVariants>, IntentProps<CardIntent> {
  /** Enables interactive hover effects (shadow enlargement or elevation translation). @default false */
  interactive?: CardInteractive | undefined

  /** Applies background-image scrim layout for full-bleed CardImage backgrounds. @default false */
  imageOverlay?: boolean | undefined
}

const resolveCardClasses = (variant: CardVariants, intent: CardIntent, imageOverlay: boolean): string => {
  if (imageOverlay) {
    return 'bg-transparent text-white flex flex-col justify-end border-2 border-(--lithos-border) shadow-[4px_4px_0px_0px_var(--lithos-shadow)]'
  }

  if (variant === 'plain') {
    return 'bg-transparent text-(--lithos-text) border-transparent shadow-none'
  }

  if (variant === 'soft') {
    const bg =
      intent === 'accent'
        ? 'bg-[color-mix(in_srgb,var(--lithos-accent)_16%,var(--lithos-surface))]'
        : 'bg-(--lithos-surface-hover)'
    return `${bg} text-(--lithos-text) border-2 border-(--lithos-border) shadow-[4px_4px_0px_0px_var(--lithos-shadow)]`
  }

  if (variant === 'solid') {
    const tone =
      intent === 'accent'
        ? 'bg-(--lithos-accent) text-(--lithos-accent-text)'
        : 'bg-(--lithos-surface) text-(--lithos-text)'
    return `${tone} border-2 border-(--lithos-border) shadow-[4px_4px_0px_0px_var(--lithos-shadow)]`
  }

  // outlined (default)
  const hoverAccent =
    intent === 'accent' ? 'transition-colors hover:bg-(--lithos-accent) hover:text-(--lithos-accent-text)' : ''
  return `bg-(--lithos-surface) text-(--lithos-text) border-2 border-(--lithos-border) shadow-[4px_4px_0px_0px_var(--lithos-shadow)] ${hoverAccent}`
}

/**
 * Card container primitive featuring hard-edged neo-brutalist shadow geometry and standardized variant/intent/size props.
 */
export const Card = ({
  size = 'md',
  variant = 'outlined',
  intent = 'default',
  interactive = false,
  imageOverlay = false,
  className,
  children,
  ...rest
}: CardProps) => {
  const classes = cn(
    'relative overflow-hidden rounded-(--lithos-radius)',
    resolveCardClasses(variant, intent, imageOverlay),
    interactive &&
      (interactive === 'elevate'
        ? 'transition-transform hover:-translate-y-1'
        : 'transition-shadow duration-150 ease-out hover:shadow-[6px_6px_0px_0px_var(--lithos-shadow)]'),
    className
  )

  return (
    <CardSizeContext.Provider value={size}>
      <div className={classes} {...rest}>
        {imageOverlay && (
          <div className="absolute inset-0 z-10 bg-linear-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />
        )}
        {children}
      </div>
    </CardSizeContext.Provider>
  )
}

/** Props for the `CardImage` component. */
export interface CardImageProps extends LithosElementProps<'img'> {
  src: string
  alt: string
  isBackground?: boolean | undefined
}

/** Image component for cards, supporting standard block headers or absolute background placement. */
export const CardImage = ({ isBackground = false, className, ...rest }: CardImageProps) => {
  const classes = cn(
    isBackground
      ? 'absolute inset-0 w-full h-full object-cover z-0'
      : 'w-full h-48 object-cover block border-b-2 border-(--lithos-border)',
    className
  )

  return <img className={classes} {...rest} />
}

/** Props for the `CardContent` body container. */
export interface CardContentProps extends LithosElementProps<'div'> {
  /** Internal padding spacing scale. Inherits parent Card `size` by default. */
  size?: CardSpacing | undefined
}

/** Body content container component for the card, managing internal padding scale. */
export const CardContent = ({ size, className, children, ...rest }: CardContentProps) => {
  const inheritedSize = useContext(CardSizeContext)
  const resolvedSize = size ?? inheritedSize

  const spacingClass: Record<CardSpacing, string> = {
    sm: 'p-3',
    md: 'p-6',
    lg: 'p-9',
  }

  return (
    <div className={cn('relative z-20', spacingClass[resolvedSize], className)} {...rest}>
      {children}
    </div>
  )
}

/** Props for the `CardTitle` heading component. */
export type CardTitleProps = LithosElementProps<'h3'>

/** Heading component for card titles, featuring bold uppercase typography. */
export const CardTitle = ({ className, children, ...rest }: CardTitleProps) => {
  return (
    <h3 className={cn('text-xl font-black uppercase tracking-tight leading-none mb-3', className)} {...rest}>
      {children}
    </h3>
  )
}

/** Props for the `CardDescription` body text component. */
export type CardDescriptionProps = LithosElementProps<'p'>

/** Paragraph text description component for cards. */
export const CardDescription = ({ className, children, ...rest }: CardDescriptionProps) => {
  return (
    <p className={cn('font-body opacity-70 leading-snug', className)} {...rest}>
      {children}
    </p>
  )
}

/** Props for the `CardFooter` action bar container. */
export interface CardFooterProps extends LithosElementProps<'div'> {
  /** Internal padding spacing scale. Inherits parent Card `size` by default. */
  size?: CardSpacing | undefined
}

/** Footer action container component for the bottom of cards, separated by a top border. */
export const CardFooter = ({ size, className, children, ...rest }: CardFooterProps) => {
  const inheritedSize = useContext(CardSizeContext)
  const resolvedSize = size ?? inheritedSize

  const spacingClass: Record<CardSpacing, string> = {
    sm: 'px-3 pt-2 pb-3',
    md: 'px-6 pt-4 pb-6',
    lg: 'px-9 pt-6 pb-9',
  }

  return (
    <div
      className={cn(
        'relative z-20 flex items-center justify-end border-t-2 border-(--lithos-border)',
        spacingClass[resolvedSize],
        className
      )}
      {...rest}
    >
      {children}
    </div>
  )
}
