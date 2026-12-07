/**
 * @fileoverview Lithos UI avatar primitive.
 * - Always circular — the shape that reads correctly both standalone and stacked in a Group.
 * - Image swaps to initials from `alt` on load failure via onError, so a dead `src` never leaves a blank box.
 */
import { useState, type Ref } from 'react'
import { getContrastText } from '../../utils/yiq'
import { useAccentColor } from '../../core/useAccentColor'
import { cn } from '../../utils/cn'
import type {
  HexColorProps,
  IntentProps,
  LithosElementProps,
  LithosIntent,
  LithosSize,
  LithosVariant,
  SizeProps,
  VariantProps,
} from '../../core/types'

/** Available sizes for Avatar components. */
export type AvatarSizes = LithosSize

/** Available visual variants for Avatar components. */
export type AvatarVariants = Extract<LithosVariant, 'solid' | 'outlined' | 'soft'>

/** Semantic tone intents for Avatar components. */
export type AvatarIntents = Extract<LithosIntent, 'default' | 'accent'>

/** Props for the Avatar component. */
export interface AvatarProps
  extends
    Omit<LithosElementProps<'span'>, 'children' | 'ref' | 'color'>,
    SizeProps<AvatarSizes>,
    VariantProps<AvatarVariants>,
    IntentProps<AvatarIntents>,
    HexColorProps {
  /** Reference to the underlying span or image element. */
  ref?: Ref<HTMLSpanElement | HTMLImageElement>

  /** The source URL of the avatar image. */
  src?: string | undefined

  /**
   * Alternative text for the avatar image, used to generate initials if the image fails or is missing.
   * @default ''
   */
  alt?: string | undefined
}

/** Props for the AvatarGroupCount component. */
export interface AvatarGroupCountProps extends Omit<LithosElementProps<'div'>, 'children'>, SizeProps<AvatarSizes> {
  /** The remaining overflow count to display. */
  count: number
}

/** Represents an individual item within an AvatarGroup. */
export interface AvatarGroupItem {
  /** The source URL of the avatar image. */
  src?: string | undefined

  /** Alternative text for the avatar image, used for initials and accessibility. */
  alt: string
}

/** Props for the AvatarGroup component. */
export interface AvatarGroupProps extends Omit<LithosElementProps<'div'>, 'children'>, SizeProps<AvatarSizes> {
  /** List of items to display in the group. */
  items: AvatarGroupItem[]

  /**
   * Maximum number of avatars to display before showing the overflow count.
   * @default 4
   */
  max?: number | undefined
}

const sizeStyles = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-12 h-12 text-base',
  lg: 'w-16 h-16 text-xl',
}

const getInitials = (value: string) =>
  value
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('') || null

/**
 * Avatar component used to display user profile pictures or fallback initials.
 */
export const Avatar = ({
  src,
  alt = '',
  variant = 'outlined',
  intent = 'default',
  size = 'md',
  color,
  className = '',
  style: customStyle,
  ref,
  ...props
}: AvatarProps) => {
  const [imgFailed, setImgFailed] = useState(false)
  const { accentColor } = useAccentColor()

  const showImage = !!src && !imgFailed
  const resolvedHex = color || (intent === 'accent' ? accentColor : undefined)
  const bgColor = variant === 'solid' ? resolvedHex || '#000000' : undefined
  const contrastedColor = bgColor ? getContrastText(bgColor) : undefined

  const classes = cn(
    'relative inline-flex items-center justify-center shrink-0 overflow-hidden rounded-full border-2 border-(--lithos-border) shadow-[2px_2px_0px_0px_var(--lithos-shadow)] font-(--font-mono) font-bold uppercase',
    variant === 'outlined' && 'bg-(--lithos-surface) text-(--lithos-text)',
    variant === 'soft' && 'bg-(--lithos-surface-hover) text-(--lithos-text)',
    sizeStyles[size],
    className
  )

  const resolvedStyle = bgColor
    ? { backgroundColor: bgColor, color: contrastedColor, ...customStyle }
    : variant === 'soft' && resolvedHex
      ? {
          backgroundColor: `color-mix(in srgb, ${resolvedHex} 18%, var(--lithos-surface))`,
          color: 'var(--lithos-text)',
          borderColor: resolvedHex,
          ...customStyle,
        }
      : variant === 'outlined' && resolvedHex
        ? {
            backgroundColor: 'var(--lithos-surface)',
            color: resolvedHex,
            borderColor: resolvedHex,
            ...customStyle,
          }
        : customStyle

  return showImage ? (
    <img
      ref={ref as Ref<HTMLImageElement>}
      src={src}
      alt={alt}
      className={cn(classes, 'object-cover')}
      style={resolvedStyle}
      onError={() => setImgFailed(true)}
      {...props}
    />
  ) : (
    <span ref={ref as Ref<HTMLSpanElement>} className={classes} style={resolvedStyle} {...props}>
      {getInitials(alt)}
    </span>
  )
}

/**
 * AvatarGroupCount component used to display the remaining overflow count in an avatar group.
 *
 * @param props - Avatar count properties for the displayed total and size. - {@link AvatarGroupCountProps}
 * @returns The rendered overflow count element.
 */
export const AvatarGroupCount = ({ count, size = 'md', className = '', ...props }: AvatarGroupCountProps) => {
  const classes = cn(
    'relative inline-flex items-center justify-center shrink-0 rounded-full border-2 border-(--lithos-border) shadow-[2px_2px_0px_0px_var(--lithos-shadow)] bg-(--lithos-surface) text-(--lithos-text) font-(--font-mono) font-bold uppercase',
    sizeStyles[size],
    className
  )

  return (
    <div className={classes} {...props}>
      +{count}
    </div>
  )
}

/**
 * AvatarGroup component used to display a clustered group of avatars with an optional overflow count.
 *
 * @param props - Avatar group properties for the items, visible limit, and size. - {@link AvatarGroupProps}
 * @returns The rendered group of avatars.
 */
export const AvatarGroup = ({ items, max = 4, size = 'md', className = '', ...props }: AvatarGroupProps) => {
  const visible = items.slice(0, max)
  const overflow = items.length - max

  return (
    <div className={cn('flex -space-x-3', className)} {...props}>
      {visible.map((item, index) => (
        <Avatar key={`${item.alt}-${index}`} src={item.src} alt={item.alt} size={size} />
      ))}
      {overflow > 0 && <AvatarGroupCount count={overflow} size={size} />}
    </div>
  )
}
