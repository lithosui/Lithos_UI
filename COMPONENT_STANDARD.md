# Lithos UI Component Standard

This document defines the canonical API, architecture, accessibility, motion, testing, and documentation contract for **all** Lithos UI components (`src/components/ui`).

Every new component PR must satisfy this standard, and existing components align with it on the `v0.2.0` standardization track.

---

## 1. Core Architectural Guarantees (Non-Negotiable)

All rules from [README.md](./README.md) and [CONTRIBUTING.md](./CONTRIBUTING.md) apply to every component:

1. **Zero-Gap Rule:** Never use CSS `gap` (`gap-*`, `gap-x-*`, `gap-y-*`) for structural layout. Use explicit margins/padding (`space-x-*`, `space-y-*`, negative-margin grids `-m-2 [&>*]:m-2`, or per-item `mr-*` / `mb-*`).
2. **YIQ Contrast Engine:** Custom colors (`color?: HexColor`) route foreground contrast through `getContrastText` in `src/utils/yiq.ts`.
3. **Specificity Overrides & Layer Safety:** Do not bypass `ThemeProvider` token injection (`--lithos-*`). Shared visual and motion utility classes in `src/tokens.css` live in `@layer components` so consumer Tailwind utilities passed via `className` always win.
4. **Hard Brutalist Geometry:** No soft box-shadow blur (`0px` blur hard offsets only) and respect `--lithos-radius`.
5. **Physics Tokens:** Interactive elements apply `.lithos-click` (or documented motion tokens) unless explicitly opted out (`variant="plain"` / text-only links).
6. **Code Style:** Named exports and arrow functions only (unless required by an external API), strict TypeScript (`exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`), `.ts`/`.tsx` only.
7. **CLI Portability (`lithos-ui add`):** Shared contracts/hooks under `src/core/` imported by UI components must remain small, React-only, and free of docs, router, or heavy external dependencies.

---

## 2. Progressive Disclosure (80% Simple + 20% Composable)

Every component must offer a **zero-boilerplate uncontrolled happy path** while keeping full compound composition and controlled state available:

- **Uncontrolled by default:** Controls work out of the box with `defaultValue` / `defaultOpen` / `defaultChecked` without requiring external `useState`.
- **Shorthand + Compound coexistence:** Composite components (`Accordion`, `Select`, `Dialog`, `Drawer`, `Popover`, `Tooltip`) accept shorthand props on the root for common cases while keeping subcomponents for custom layouts:
  ```tsx
  // 80% happy path (0 useState, ~4 lines)
  <Dialog trigger={<Button>Edit Profile</Button>} title="Edit Profile">
    <p>Update your details below.</p>
  </Dialog>

  // 20% custom composition + controlled state
  <Dialog open={open} onOpenChange={setOpen} size="lg">
    <DialogHeader icon={<IconSettings />}>...</DialogHeader>
    <DialogBody>...</DialogBody>
    <DialogFooter>...</DialogFooter>
  </Dialog>
  ```
- **Docs Basic example rule:** The first **Basic** example on every component docs page must require **zero `useState`** and fit cleanly in **~5 lines of JSX or less**.

---

## 3. Universal Prop Vocabulary & Value Sets

**One concept = one prop name** across the entire library.

### 3.1 Shared Prop Table

| Concept                   | Prop Name(s)                                   | Standard Type                                                           | Standard Default                                    | Notes                                                                                                                                                                                                                           |
| ------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Dimensions**            | `size`                                         | `'sm' \| 'md' \| 'lg'`                                                  | `'md'`                                              | Physical component dimensions (padding, height, typography). Never `'default'`. Components like `Dialog` may extend with `'xl'` when needed, still defaulting to `'md'`.                                                        |
| **Visual shell**          | `variant`                                      | `'solid' \| 'outlined' \| 'soft' \| 'plain'`                            | Component-specific (e.g. `'solid'` or `'outlined'`) | Structural surface treatment only — **never** encodes color meaning (`intent`). Each component supports the relevant subset.                                                                                                    |
| **Semantic tone**         | `intent`                                       | `'default' \| 'accent' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'default'`                                         | Color/semantic meaning only (`'danger'` replaces `'error'`; `'info'` retained for status feedback).                                                                                                                             |
| **Custom color**          | `color`                                        | `HexColor \| string` _(prefer `HexColor`)_                              | —                                                   | Passed through `getContrastText` (YIQ engine) for foreground contrast.                                                                                                                                                          |
| **Value state**           | `value`, `defaultValue`, `onValueChange`       | `T`, `T`, `(value: T) => void`                                          | —                                                   | For string, number, array, or date value controls (`Input`, `Textarea`, `Select`, `Slider`, `Tabs`, `AccordionGroup`, `CheckboxGroup`, `Calendar`, `DatePicker`, `Pagination`). Preserves native `onChange` on native elements. |
| **Boolean check state**   | `checked`, `defaultChecked`, `onCheckedChange` | `boolean`, `boolean`, `(checked: boolean) => void`                      | `false`                                             | For boolean controls (`Checkbox`, `Toggle`) so native HTML `value` (form submission string) never collides with boolean state. Preserves native `onChange` on `<input>`.                                                        |
| **Overlay visibility**    | `open`, `defaultOpen`, `onOpenChange`          | `boolean`, `boolean`, `(open: boolean) => void`                         | `false`                                             | For all overlays & collapsible panels (`Dialog`, `Drawer`, `Popover`, `Dropdown`, `Tooltip`, `Accordion`, `Sidebar`). Replaces `onClose`, `initialOpen`, `setOpen`.                                                             |
| **Shorthand trigger**     | `trigger`                                      | `ReactNode`                                                             | —                                                   | Optional root trigger for uncontrolled/shorthand overlays (`Dialog`, `Drawer`, `Popover`, `Tooltip`).                                                                                                                           |
| **Form / UI states**      | `disabled`, `invalid`, `required`, `readOnly`  | `boolean`                                                               | `false`                                             | Native HTML attribute names only (never `isDisabled`, `hasError`, etc.).                                                                                                                                                        |
| **Translations / Labels** | `labels`                                       | `Partial<ComponentLabels>`                                              | English defaults                                    | Single object prop for user-facing and screen-reader strings (buttons, nav landmarks, empty states, ARIA announcements).                                                                                                        |
| **Sub-element classes**   | `classes`                                      | `Partial<Record<Slot, LithosClass>>`                                    | —                                                   | Optional slot styling map on complex composites (`Accordion`, `Calendar`) without polluting top-level props.                                                                                                                    |
| **DOM & styling**         | `ref`, `className`, `...props`                 | `LithosElementProps<T>` / `AsChildProps`                                | —                                                   | `ref` forwarded directly (React 19 prop), `...props` spread onto root/control element, `cn(..., className)` always places `className` last.                                                                                     |

### 3.2 Documented Component Exceptions

1. **Vector Icons (`IconProps`) & `Spinner`:** Keep numeric/string pixel sizing (`size?: number | string`, default `16` for icons, `24` for `Spinner`) and `color?: string` defaulting to `'currentColor'`.
2. **Inline Dismissible `Alert`:** `Alert` is not an overlay, so `onClose?: () => void` and `onUndo?: () => void` remain callback triggers (with close/undo text moved into `labels?: Partial<AlertLabels>`).
3. **`Kbd`:** Supports `'xs' | 'sm' | 'md' | 'lg'` (defaulting to `'md'`) for compact inline keycaps.
4. **Domain layout variants (`Pagination`, `Marquee`, `Skeleton`, `Table`, `Tabs`, `Card`, `Typography`):** Specialized layout/shape tokens (`orientation`, `shape`, `mode`, `placement`, `display`, typographic roles) are documented per component in Section 4.

---

## 4. Per-Component Standardized Props & Values Reference

### 4.1 Display & Static Primitives

| Component                                       | `size` (Default)                        | `variant` (Default)                                                                                                          | `intent` (Default)                                                                    | Key Standardized Props & Changes                                                                                                                                 |
| ----------------------------------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Alert**                                       | `'sm' \| 'md' \| 'lg'` (`'md'`)         | `'solid' \| 'outlined' \| 'soft'` (`'outlined'`)                                                                             | `'default' \| 'accent' \| 'success' \| 'warning' \| 'danger' \| 'info'` (`'default'`) | `title?`, `color?`, `onClose?`, `onUndo?`, `labels?: Partial<{ close; undo }>` _(renames `filled` -> `solid`, `error` -> `danger`)_                              |
| **Avatar**                                      | `'sm' \| 'md' \| 'lg'` (`'md'`)         | `'solid' \| 'outlined' \| 'soft'` (`'outlined'`)                                                                             | `'default' \| 'accent'` (`'default'`)                                                 | `src?`, `alt?`, `color?`, `ref`; `AvatarGroup`: `items`, `max = 4`, `size = 'md'`                                                                                |
| **Badge**                                       | `'sm' \| 'md' \| 'lg'` (`'md'`)         | `'solid' \| 'outlined' \| 'soft'` (`'solid'`)                                                                                | `'default' \| 'accent' \| 'success' \| 'warning' \| 'danger' \| 'info'` (`'default'`) | `color?`, `ref` _(drops `size="default"`, adds `variant`, renames `error` -> `danger`)_                                                                          |
| **Button**                                      | `'sm' \| 'md' \| 'lg'` (`'md'`)         | `'solid' \| 'outlined' \| 'soft' \| 'plain'` (`'solid'`)                                                                     | `'default' \| 'accent' \| 'success' \| 'warning' \| 'danger'` (`'accent'`)            | `color?`, `fullWidth = false`, `type = 'button'`, `iconLeft?`, `iconRight?`, `disabled`, `loading?` _(splits old `ButtonVariant` into `variant` + `intent`)_     |
| **ButtonGroup**                                 | `'sm' \| 'md' \| 'lg'` (`'md'`)         | —                                                                                                                            | —                                                                                     | `orientation?: 'horizontal' \| 'vertical'` (`'horizontal'`), `attached = false` _(renames `mode` -> `orientation`)_                                              |
| **Card**                                        | `'sm' \| 'md' \| 'lg'` (`'md'`)         | `'solid' \| 'outlined' \| 'soft' \| 'plain'` (`'outlined'`)                                                                  | `'default' \| 'accent'` (`'default'`)                                                 | `interactive = false`; `CardImage`: `src`, `alt`, `isBackground`; `CardContent`/`CardFooter` inherit spacing; `CardTitle`, `CardDescription`                     |
| **Kbd**                                         | `'xs' \| 'sm' \| 'md' \| 'lg'` (`'md'`) | `'solid' \| 'outlined' \| 'soft'` (`'outlined'`)                                                                             | `'default' \| 'accent'` (`'default'`)                                                 | `color?`; `KbdGroup`: `attached = false`                                                                                                                         |
| **Label**                                       | `'sm' \| 'md' \| 'lg'` (`'md'`)         | —                                                                                                                            | `'default' \| 'danger'` (`'default'`)                                                 | `required = false`, `disabled = false`, `invalid = false`                                                                                                        |
| **Marquee**                                     | `'sm' \| 'md' \| 'lg'` (`'md'`)         | `'solid' \| 'outlined' \| 'soft' \| 'plain'` (`'outlined'`)                                                                  | `'default' \| 'accent' \| 'warning'` (`'default'`)                                    | `direction = 'left'`, `speed = 'normal'`, `noPause = false`, `fadeEdges = false`, `repeat = 3`                                                                   |
| **Skeleton**                                    | —                                       | `'text' \| 'rectangular' \| 'rounded' \| 'circular'` (`'text'`)                                                              | `'default' \| 'accent'` (`'default'`)                                                 | `animation = 'shimmer'`, `width?`, `height?`, `respectReducedMotion = true` _(renames `tone` -> `intent`)_; `SkeletonText`: `lines = 3`, `lastLineWidth = '60%'` |
| **Spinner**                                     | `number \| string` (`24`)               | —                                                                                                                            | `'default' \| 'accent'` (`'default'`)                                                 | `color?`, `icon = 'loader'`, `anticlockwise = false`, `labels?: Partial<{ loading }>` _(pixel `size` exception)_                                                 |
| **Typography**                                  | —                                       | `'hero' \| 'h1'..'h6' \| 'body' \| 'lead' \| 'blockquote' \| 'caption' \| 'small' \| 'label' \| 'code' \| 'mark'` (`'body'`) | —                                                                                     | `as?`, `color?: HexColor \| string` _(typographic scale stays domain-specific)_                                                                                  |
| **Icons**                                       | `number \| string` (`16`)               | —                                                                                                                            | —                                                                                     | `strokeWidth = 2`, `color = 'currentColor'` _(pixel `size` exception)_                                                                                           |
| **KineticGrid / LithosLogo / StrataBackground** | —                                       | —                                                                                                                            | —                                                                                     | Architectural/brand primitives: domain props + `LithosElementProps` + `ref` + `className` last                                                                   |

### 4.2 Value Controls & Form Primitives

| Component                      | `size` (Default)                | `variant` (Default)                                         | State Props (`value` / `checked`)                                                                    | Key Standardized Props & Changes                                                                                                                                                                                    |
| ------------------------------ | ------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Input**                      | `'sm' \| 'md' \| 'lg'` (`'md'`) | `'solid' \| 'outlined' \| 'soft' \| 'plain'` (`'outlined'`) | `value`, `defaultValue`, `onValueChange`, native `onChange`                                          | `invalid`, `disabled`, `required`, `readOnly`, `ref` _(drops `size="default"`, adds `variant` & `onValueChange`)_; `InputGroup`                                                                                     |
| **Textarea**                   | `'sm' \| 'md' \| 'lg'` (`'md'`) | `'solid' \| 'outlined' \| 'soft' \| 'plain'` (`'outlined'`) | `value`, `defaultValue`, `onValueChange`, native `onChange`                                          | `invalid`, `disabled`, `required`, `readOnly`, `autoSize = false`, `resize = 'vertical'`, `rows` _(drops `size="default"`, adds `onValueChange`)_                                                                   |
| **Select**                     | `'sm' \| 'md' \| 'lg'` (`'md'`) | `'solid' \| 'outlined' \| 'soft' \| 'plain'` (`'outlined'`) | `value?: string \| string[]`, `defaultValue?`, `onValueChange?`                                      | `options?`, `multiple = false`, `placeholder?`, `disabled`, `invalid`, `required`, `open?`, `defaultOpen?`, `onOpenChange?`, `labels`                                                                               |
| **Slider**                     | `'sm' \| 'md' \| 'lg'` (`'md'`) | `'solid' \| 'outlined'` (`'solid'`)                         | `value?: number`, `defaultValue?: number`, `onValueChange?`, native `onChange`                       | `orientation?: 'horizontal' \| 'vertical'` (`'horizontal'`), `shape = 'square'`, `min = 0`, `max = 100`, `step = 1`, `color?`, `disabled`                                                                           |
| **Checkbox**                   | `'sm' \| 'md' \| 'lg'` (`'md'`) | `'outlined' \| 'solid'` (`'outlined'`)                      | `checked?`, `defaultChecked?`, `onCheckedChange?`, native `onChange`                                 | `indeterminate = false`, `label?`, `description?`, `color?`, `disabled`, `invalid`, `required`, `value` _(HTML form value)_; `CheckboxGroup`: `value`, `defaultValue`, `onValueChange`, `orientation`               |
| **Toggle**                     | `'sm' \| 'md' \| 'lg'` (`'md'`) | `'solid' \| 'outlined'` (`'solid'`)                         | `checked?`, `defaultChecked?`, `onCheckedChange?`                                                    | `label?`, `color?`, `disabled`, `invalid`, `required` _(uncontrolled via `useControllableState`)_                                                                                                                   |
| **Tabs**                       | `'sm' \| 'md' \| 'lg'` (`'md'`) | `'solid' \| 'outlined' \| 'plain'` (`'outlined'`)           | `value?`, `defaultValue?`, `onValueChange?`                                                          | `orientation?: 'horizontal' \| 'vertical'` (`'horizontal'`)                                                                                                                                                         |
| **Accordion / AccordionGroup** | `'sm' \| 'md' \| 'lg'` (`'md'`) | `'solid' \| 'outlined' \| 'plain'` (`'outlined'`)           | Group: `value?`, `defaultValue?`, `onValueChange?`; Item: `open?`, `defaultOpen?`, `onOpenChange?`   | `Accordion`: `title`, `value?`, `disabled`, `classes?`; `AccordionGroup`: `allowMultiple = false`                                                                                                                   |
| **Pagination**                 | `'sm' \| 'md' \| 'lg'` (`'md'`) | `'solid' \| 'outlined' \| 'plain'` (`'outlined'`)           | `value?: number`, `defaultValue?: number = 1`, `onValueChange?: (page: number) => void`              | `count`, `display?: 'classic' \| 'dots' \| 'bordered' \| 'track' \| 'compact' \| 'progress'`, `shape = 'square'`, `position = 'center'`, `labels`                                                                   |
| **Calendar**                   | `'sm' \| 'md' \| 'lg'` (`'md'`) | —                                                           | `value?: CalendarValue`, `defaultValue?`, `onValueChange?`                                           | `mode = 'single'`, `month?`, `defaultMonth?`, `onMonthChange?`, `minDate?`, `maxDate?`, `disabledDates?`, `isDateDisabled?`, `dateColors?`, `firstDayOfWeek = 0`, `locale`, `bordered = true`, `classes?`, `labels` |
| **DatePicker**                 | `'sm' \| 'md' \| 'lg'` (`'md'`) | `'solid' \| 'outlined' \| 'soft'` (`'outlined'`)            | `value?: CalendarValue`, `defaultValue?`, `onValueChange?`, `open?`, `defaultOpen?`, `onOpenChange?` | `mode = 'single'`, `placeholder?`, `disabled`, `invalid`, `required`, `clearable`, `dateFormat`, `presets?`, `labels` _(unifies `initialOpen`, range/action labels, drops `size="default"`)_                        |
| **Breadcrumb**                 | `'sm' \| 'md' \| 'lg'` (`'md'`) | —                                                           | —                                                                                                    | `items?`, `mode = 'default'`, `separator?`, `showHomeIcon = true`, `maxItems = 4`, `itemsBeforeCollapse = 1`, `itemsAfterCollapse = 1`, `labels`                                                                    |
| **Carousel**                   | —                               | —                                                           | `value?: number`, `defaultValue?: number = 0`, `onValueChange?: (index: number) => void`             | `orientation?: 'horizontal' \| 'vertical'`, `loop = false`, `autoplay?` / `playInfinite`, `labels`                                                                                                                  |
| **Command**                    | `'sm' \| 'md' \| 'lg'` (`'md'`) | —                                                           | `value?`, `defaultValue?`, `onValueChange?`, Dialog: `open?`, `defaultOpen?`, `onOpenChange?`        | `filter?`, `requireSearch = false`, `labels`                                                                                                                                                                        |
| **Table**                      | `'sm' \| 'md' \| 'lg'` (`'md'`) | `'outlined' \| 'plain'` (`'outlined'`)                      | —                                                                                                    | `striped = false`, `hoverable = false`, `stickyHeader = false`; `TableHeader`: `intent?: 'default' \| 'accent'`                                                                                                     |

### 4.3 Overlays & Navigation Containers

| Component                 | `size` (Default)                        | `variant` (Default)                               | Overlay Props                            | Shorthand & Key Standardized Props                                                                                     |
| ------------------------- | --------------------------------------- | ------------------------------------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Dialog**                | `'sm' \| 'md' \| 'lg' \| 'xl'` (`'md'`) | `'solid' \| 'outlined' \| 'plain'` (`'outlined'`) | `open?`, `defaultOpen?`, `onOpenChange?` | `trigger?`, `title?`, `description?`, `footer?`, `intent`, `scrollable = false`, `initialFocusRef?`, `labels`          |
| **Drawer**                | `'sm' \| 'md' \| 'lg'` (`'md'`)         | `'solid' \| 'outlined'` (`'outlined'`)            | `open?`, `defaultOpen?`, `onOpenChange?` | `trigger?`, `title?`, `description?`, `placement = 'right'`, `mode = 'default'`, `transition = 'slide'`, `labels`      |
| **Popover**               | `'sm' \| 'md' \| 'lg'` (`'md'`)         | `'solid' \| 'outlined'` (`'outlined'`)            | `open?`, `defaultOpen?`, `onOpenChange?` | `trigger?`, `placement = 'bottom-start'`, `modal = false`, `offset = 0`, `matchTriggerWidth = true`                    |
| **Dropdown**              | `'sm' \| 'md' \| 'lg'` (`'md'`)         | `'solid' \| 'outlined'` (`'outlined'`)            | `open?`, `defaultOpen?`, `onOpenChange?` | `trigger?`, `placement = 'bottom-start'`, `labels`                                                                     |
| **Tooltip**               | `'sm' \| 'md' \| 'lg'` (`'md'`)         | `'solid' \| 'outlined'` (`'solid'`)               | `open?`, `defaultOpen?`, `onOpenChange?` | `content?` or compound `TooltipTrigger` + `TooltipContent`, `intent?: 'default' \| 'accent'`                           |
| **Toast / ToastProvider** | —                                       | `'solid' \| 'outlined'` (`'solid'`)               | —                                        | `ToastProps`: `intent`, `color?`, `duration = 5000`, `transition`, `showProgress`, `action?`, `renderToast?`, `labels` |
| **Sidebar**               | —                                       | —                                                 | `open?`, `defaultOpen?`, `onOpenChange?` | `mode = 'permanent'`, `placement = 'left'`, `breakpoints`, `labels`                                                    |
| **MiniThemeEngine**       | —                                       | —                                                 | `open?`, `defaultOpen?`, `onOpenChange?` | `labels` for title, sections, dark/light toggles, close button, and action button                                      |

---

## 5. i18n (`labels`) Contract

Every user-facing or ARIA string inside a component comes from a typed `DEFAULT_LABELS` object merged with `props.labels`:

```ts
export interface CalendarLabels {
  previousMonth: string
  nextMonth: string
  selectMonth: string
  selectYear: string
  selectedDate: (date: string) => string
}
```

- Components expose `labels?: Partial<ComponentLabels> | undefined`.
- Merged internally via `mergeLabels(DEFAULT_LABELS, props.labels)` in `src/core/utils/mergeLabels.ts` (`exactOptionalPropertyTypes`-safe).

---

## 6. Motion & Exit Lifecycle Standard

1. **CSS Tokens (`src/tokens.css`):**
   - Standard tokens (`--lithos-duration-*`, `--lithos-ease-*`) and shared animation utilities live inside `@layer components` with `@media (prefers-reduced-motion: reduce)` fallbacks.
2. **Presence / Collapse Primitives (`src/core/components/`):**
   - Overlays coordinate mount/exit animation timing via shared `Presence` / `usePresence` (listening for `animationend`/`transitionend` with zero-delay unmount when reduced-motion is enabled or no CSS animation is active).
   - Collapsibles (`Accordion`) coordinate expansion cleanly via `Collapse`.

---

## 7. Golden Reference Templates

> Keep reference code inside this spec rather than inside `src/components/ui/` so ESLint, Vitest, and `build-registry.js` do not scan template files.

### 7.1 Simple Primitive

```tsx
import type { LithosElementProps, LithosSize, LithosVariant, LithosIntent, HexColorProps } from '../../core/types'
import { cn } from '../../utils/cn'
import { getContrastText } from '../../utils/yiq'

export type ExampleVariant = Extract<LithosVariant, 'solid' | 'outlined' | 'soft'>

export interface ExampleProps extends LithosElementProps<'span'>, HexColorProps {
  /** Component scale step. @default 'md' */
  size?: LithosSize | undefined
  /** Structural surface shell. @default 'solid' */
  variant?: ExampleVariant | undefined
  /** Semantic color tone. @default 'default' */
  intent?: LithosIntent | undefined
}

export const Example = ({
  size = 'md',
  variant = 'solid',
  intent = 'default',
  color,
  className,
  style,
  children,
  ref,
  ...props
}: ExampleProps) => {
  const customStyle = color ? { backgroundColor: color, color: getContrastText(color), ...style } : style

  return (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center border-2 border-(--lithos-border) rounded-(--lithos-radius)',
        sizeStyles[size],
        resolveShellAndIntent(variant, intent),
        className
      )}
      style={customStyle}
      {...props}
    >
      {children}
    </span>
  )
}
```

### 7.2 Controllable Overlay with Progressive Disclosure

```tsx
import { cloneElement, isValidElement, type ReactNode } from 'react'
import { useControllableState } from '../../../core/hooks/useControllableState'
import { mergeLabels } from '../../../core/utils/mergeLabels'
import { Presence } from '../../../core/components/Presence'
import type { OverlayProps, LabelsProps, LithosElementProps } from '../../../core/types'

export interface ExampleModalLabels {
  close: string
}

const DEFAULT_LABELS: ExampleModalLabels = {
  close: 'Close dialog',
}

export interface ExampleModalProps
  extends Omit<LithosElementProps<'div'>, 'title'>,
    OverlayProps,
    LabelsProps<ExampleModalLabels> {
  /** Optional trigger element enabling uncontrolled shorthand usage. */
  trigger?: ReactNode | undefined
  /** Optional shorthand heading rendered inside DialogHeader. */
  title?: ReactNode | undefined
}

export const ExampleModal = ({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  trigger,
  title,
  labels,
  children,
  className,
  ref,
  ...props
}: ExampleModalProps) => {
  const [open, setOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })
  const mergedLabels = mergeLabels(DEFAULT_LABELS, labels)

  return (
    <>
      {isValidElement<{ onClick?: () => void }>(trigger) &&
        cloneElement(trigger, { onClick: () => setOpen(true) })}

      <Presence present={open}>
        {() => /* Render portal + DialogHeader(closeLabel: mergedLabels.close) + DialogBody */}
      </Presence>
    </>
  )
}
```

---

## 8. Enforcement: Tests & Docs Checklist

1. **Automated Vitest Contract (`src/tests/helpers/componentContract.tsx`):**
   Every UI component test file executes the shared contract suite verifying:
   - `ref` forwarding to the primary DOM element
   - `className` override ordering (`cn(..., className)` wins last)
   - `...props` attribute passthrough
   - `disabled` / `invalid` / `readOnly` semantics (where supported)
   - `labels` overrides replace default English strings (where supported)
   - `jest-axe` passes with zero accessibility violations
2. **Docs Section Order (`src/docs/pages/[Component].tsx`):**
   1. Title + Description (+ automatic `unreleasedRegistry` banner if unreleased)
   2. `Installation` (CLI + npm tabs)
   3. `Examples` (starts with `Basic`: zero `useState`, ~5 lines of JSX)
   4. `Anatomy` (only for multi-part compound components)
   5. `Accessibility` (keyboard interactions, roles, screen reader notes)
   6. `API Reference` (`PropsTable`)
3. **PR Review Gate:** [.github/COMPONENT_REVIEW_CHECKLIST.md](./.github/COMPONENT_REVIEW_CHECKLIST.md) verifies compliance with this document before merge.
