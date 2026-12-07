import type { LithosElementProps, LithosSize, LithosVariant, SizeProps, VariantProps } from '../../core/types'
import { createContext, useContext, useEffect, useId, useMemo, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import { cn } from '../../utils/cn'
import { colors } from '../../utils/colors'

interface FieldContextValue {
  controlId: string
  descriptionId: string
  hasDescription: boolean
  setHasDescription: Dispatch<SetStateAction<boolean>>
}

const FieldContext = createContext<FieldContextValue | null>(null)

/** Visual style treatment for the textarea surface. */
export type TextareaVariant = LithosVariant

/** Scale preset for textarea typography and spacing. */
export type TextareaSize = LithosSize

/** Allowed resize axes for the textarea element. */
export type TextareaResize = 'none' | 'vertical' | 'horizontal' | 'both'

export interface TextareaProps
  extends LithosElementProps<'textarea'>, SizeProps<TextareaSize>, VariantProps<TextareaVariant> {
  /** Applies the shared danger border and exposes the invalid state to assistive technology. */
  invalid?: boolean | undefined

  /** Starts at one row and grows with content, up to the CSS max-height. */
  autoSize?: boolean | undefined

  /** Native resize affordance. */
  resize?: TextareaResize | undefined

  /** Convenience callback invoked with the updated string value alongside native `onChange`. */
  onValueChange?: ((value: string) => void) | undefined
}

// Match Input's one-row heights: 32, 44 and 48px, including borders.
const sizeClasses: Record<TextareaSize, string> = {
  sm: 'min-h-8 leading-5 text-xs px-2 py-1',
  md: 'min-h-11 leading-5 text-base px-3 py-2.5',
  lg: 'min-h-12 leading-5 text-lg px-4 py-3',
}

const resizeClasses = {
  none: 'resize-none',
  vertical: 'resize-y',
  horizontal: 'resize-x',
  both: 'resize',
}

const variantClasses = {
  plain: 'border-transparent bg-transparent text-(--lithos-text) shadow-none',
  outlined:
    'border-(--lithos-border) bg-(--lithos-surface) text-(--lithos-text) shadow-[2px_2px_0_0_var(--lithos-shadow)]',
  soft: 'border-transparent bg-(--lithos-accent)/15 text-(--lithos-text) shadow-none',
  solid: 'border-(--lithos-text) bg-(--lithos-text) text-(--lithos-bg) shadow-[2px_2px_0_0_var(--lithos-shadow)]',
}

/**
 * Native multiline field with theme tokens and hard focus shadows.
 * Like Input, fields use focus shadows instead of click translation so typing
 * and selecting text never moves the field. No effects or layout measurement.
 */
export const Textarea = ({
  className,
  variant = 'outlined',
  invalid,
  size = 'md',
  autoSize = false,
  resize = autoSize ? 'none' : 'vertical',
  rows,
  style,
  'aria-invalid': ariaInvalid,
  id,
  'aria-describedby': ariaDescribedBy,
  onChange,
  onValueChange,
  ...props
}: TextareaProps) => {
  const field = useContext(FieldContext)
  const descriptionIds =
    [field?.hasDescription ? field.descriptionId : undefined, ariaDescribedBy].filter(Boolean).join(' ') || undefined
  return (
    <textarea
      {...props}
      id={id ?? field?.controlId}
      aria-describedby={descriptionIds}
      rows={rows ?? (autoSize ? 1 : 4)}
      aria-invalid={invalid || ariaInvalid}
      onChange={(e) => {
        onChange?.(e)
        onValueChange?.(e.target.value)
      }}
      className={cn(
        'block w-full min-w-0 rounded-(--lithos-radius) border-2 font-mono font-bold outline-none focus:shadow-[4px_4px_0_0_var(--lithos-shadow)]',
        variantClasses[variant],
        sizeClasses[size],
        autoSize && 'field-sizing-content max-h-64 overflow-y-auto',
        resizeClasses[resize],
        props.disabled
          ? 'cursor-not-allowed opacity-50'
          : 'transition-shadow motion-reduce:transition-none hover:shadow-[4px_4px_0_0_var(--lithos-shadow)]',
        className
      )}
      style={invalid ? { borderColor: colors.danger, ...style } : style}
    />
  )
}

/** Props for the `Field` wrapper, including the optional control ID. */
export interface FieldProps extends LithosElementProps<'div'> {
  /** ID of the labeled control. Generated automatically when omitted. */
  controlId?: string
}

/**
 * Groups a Textarea with its label and optional description.
 *
 * @param props - Wrapper properties including the optional control ID and children. - {@link FieldProps}
 * @returns A field context wrapper.
 */
export const Field = ({ controlId, className, children, ...props }: FieldProps) => {
  const generatedId = useId()
  const id = controlId ?? generatedId
  const [hasDescription, setHasDescription] = useState(false)
  const value = useMemo(
    () => ({ controlId: id, descriptionId: `${id}-description`, hasDescription, setHasDescription }),
    [id, hasDescription]
  )

  return (
    <FieldContext.Provider value={value}>
      <div {...props} className={cn('w-full', className)}>
        {children}
      </div>
    </FieldContext.Provider>
  )
}

/** Props for the `FieldLabel` native label element. */
export type FieldLabelProps = Omit<LithosElementProps<'label'>, 'color'>

/**
 * Native label connected to the Textarea inside Field.
 *
 * @param props - Label properties, including native label attributes. - {@link FieldLabelProps}
 * @returns A label associated with the field control.
 */
export const FieldLabel = ({ className, htmlFor, ...props }: FieldLabelProps) => {
  const field = useContext(FieldContext)
  return (
    <label
      {...props}
      htmlFor={htmlFor ?? field?.controlId}
      className={cn('mb-2 block text-(length:--lithos-label-size) font-extrabold tracking-wide uppercase', className)}
    />
  )
}

/** Props for the `FieldDescription` helper or validation text. */
export type FieldDescriptionProps = Omit<LithosElementProps<'p'>, 'id' | 'color'>

/**
 * Helper or validation text linked automatically to the Textarea inside Field.
 *
 * @param props - Description properties, including paragraph attributes. - {@link FieldDescriptionProps}
 * @returns A paragraph associated with the field control.
 */
export const FieldDescription = ({ className, ...props }: FieldDescriptionProps) => {
  const field = useContext(FieldContext)
  const setHasDescription = field?.setHasDescription
  useEffect(() => {
    setHasDescription?.(true)
    return () => setHasDescription?.(false)
  }, [setHasDescription])

  return (
    <p
      {...props}
      id={field?.descriptionId}
      className={cn(
        'mt-2 text-(length:--lithos-small-size) font-semibold leading-normal text-(--lithos-text)/70',
        className
      )}
    />
  )
}
