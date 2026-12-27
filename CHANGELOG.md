# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [0.3.0]

### Fixed

- **Floating Trigger Ref Preservation (`PopoverTrigger`, `DatePickerTrigger`):** Merged `childProps.ref` into `useMergeRefs` and applied `ref` after `...childProps` so `asChild` triggers with `ref: undefined` in React 19 no longer overwrite Floating UI's `refs.setReference` (fixes `Calendar` month/year selects, `Select`, `Popover`, `Dropdown`, and `DatePicker` pinning to `(0, 0)`).
- **`Select` Cleanup:** Removed the unused standalone `useFloating()` instance and disconnected `useListNavigation` / `useTypeahead` hooks from `src/components/ui/select/Select.tsx`.

## [0.2.0]

### Added

- **Component Standard (`COMPONENT_STANDARD.md`):** Established the unified Lithos UI `v0.2.0` component contract covering prop naming (`size`, `variant`, `intent`, `orientation`, `labels`, `OverlayProps`, `ControllableProps`, `CheckableProps`), TypeScript conventions (`exactOptionalPropertyTypes`), YIQ contrast, Zero-Gap layout, and PR review checklist (`CONTRIBUTING.md`, `.github/COMPONENT_REVIEW_CHECKLIST.md`).
- **Core Primitives:** Added shared types in `src/core/types.ts`, `useControllableState` in `src/core/hooks/useControllableState.ts`, `mergeLabels` in `src/core/utils/mergeLabels.ts`, exit-lifecycle `usePresence` / `Presence` in `src/core/hooks/usePresence.ts` and `src/core/components/Presence.tsx`, and `Collapse` in `src/core/components/Collapse.tsx`.
- **Shared Contract Test Suite:** Added `describeLithosContract` in `src/tests/helpers/componentContract.tsx` and attached it across component test suites.
- **Shorthand + Compound Overlays:** Added progressive-disclosure shorthand props (`trigger`, `title`, `description`, `footer`, `content`) to `Dialog`, `Drawer`, `Popover`, `Dropdown`, and `Tooltip`, plus `labels` i18n overrides across interactive and overlay components.

### Changed

- **Unified Size Scale:** Standardized form and display controls (`Input`, `Textarea`, `Select`, `DatePicker`, `Badge`, `Alert`, `Button`, `Avatar`, `Card`, `Kbd`, `Label`, `Marquee`, `Skeleton`, `Tabs`, `Accordion`, `Pagination`, `Calendar`, `Breadcrumb`, `Command`, `Table`) onto `'sm' | 'md' | 'lg'` (`'md'` default), removing `'default'` where previously used (`Input`, `Textarea`, `Badge`, `DatePicker`).
- **Unified Structural `variant` and Semantic `intent`:** Separated structural `variant` (`'solid' | 'outlined' | 'soft' | 'plain'`) from semantic `intent` (`'default' | 'accent' | 'success' | 'danger' | 'warning' | 'info'`) across `Button`, `Badge`, `Alert`, `Avatar`, `Card`, `Kbd`, `Marquee`, `Skeleton`, `Spinner`, `Pagination`, `Tabs`, `Accordion`, `Dialog`, `Drawer`, `Popover`, `Tooltip`, `Toast`, `TableHeader`, `Checkbox`, `Toggle`, `Slider`, `Input`, and `Select`.
- **Unified State & Overlay Callbacks:** Standardized controlled/uncontrolled value props onto `value` / `defaultValue` / `onValueChange` (`Input`, `Textarea`, `Select`, `Slider`, `CheckboxGroup`, `Tabs`, `AccordionGroup`, `Pagination`, `Calendar`, `DatePicker`, `Carousel`, `Command`), checkable controls onto `checked` / `defaultChecked` / `onCheckedChange` (`Checkbox`, `Toggle`), and overlays onto `open` / `defaultOpen` / `onOpenChange` (`Dialog`, `CustomDialog`, `CommandDialog`, `Drawer`, `Popover`, `Dropdown`, `Tooltip`, `Sidebar`, `MiniThemeEngine`, `Select`, `Accordion`, `DatePicker`).
- **Unified `orientation` & `display`:** Replaced layout `mode` / `variant` overloads with `orientation` (`ButtonGroup`, `CheckboxGroup`, `Slider`, `Tabs`, `Carousel`) and `display` (`Pagination`, `DatePicker`).
- **Renamed `'error'` Intent to `'danger'`:** Unified error/destructive status intent naming onto `'danger'` across `colors`, `Alert`, `Badge`, `Dialog`, and `Toast`.

## [0.1.5]

### Added (0.1.5)

- **Label:** Added a native form label with token-based typography, three sizes, required markers, disabled styling, and native attributes/ref support. Includes documentation, standalone examples, navigation, showcase, package exports, CLI installation, and behavior/accessibility tests.
- **Textarea:** Added a native multiline field matching Input sizing, with plain, outlined, soft, and solid variants, accessible validation, automatic sizing, and manual resize controls.
  - Added Textarea documentation, code-only Anatomy, props reference, lazy route, navigation, component showcase, package exports, CLI installation, and behavior/accessibility tests.
  - Added `Field`, `FieldLabel`, and `FieldDescription` helpers within Textarea for connected labels and descriptions, plus examples with submit buttons, local attachments, emoji insertion, and separate character-count and word-count samples showing used/total and remaining counts with enforced limits.
- **Slider:** Added a native horizontal/vertical range primitive with controlled/uncontrolled values, numeric change callbacks, bounds and steps, disabled state, three thumb sizes, native form support, and theme-token track/thumb styling.
  - Added Slider documentation, standalone examples, props reference, component showcase, navigation, package exports, CLI registry entry, and behavior/accessibility tests.
  - Added square and round shapes, filled sliders controlling whole-app brightness with both icons inside or outside, a three-color Easy/Medium/Hard distribution slider with adjustable shares totaling 100%, and optional custom thumb colors with YIQ border contrast.
  - Added a two-handle range slider example with theme-styled handles, a highlighted selected interval, 1% increments, and keyboard-accessible minimum/maximum values, plus separate horizontal/vertical orientation examples and stepped examples.
- **Marquee:** Added continuous infinite-scrolling ticker primitive with variants (`default`, `accent`, `warning`, `ghost`, `bordered`), directional scrolling, speed presets/numeric durations, pause-on-hover toggle, edge fade masks, and CLI registry support.
- **Animations:** Added theme-level motion (`spring`, `snap`, `smooth`, `pop`, `sink`, `lift`, `stamp`, `flip`, `flat`) and surface effect (`gradient`, `glint`, `stripes`, `dots`) tokens, `ThemeProvider` / `MiniThemeEngine` controls, and documentation examples.
- Added new icons -> `IconAlertCircle`, `IconBell` and `IconInfo`.
- Added new `Toast` features:
  - Choose between different transitions: `slide-up`, `slide-down`, `scale`, `fade` or `none`.
  - `ToastProvider` now accepts a `renderToast` prop used to create a custom `Toast` layout. The element returned by that function is wrapped by the `ToastItem`.
  - Added swipe-on-dismiss feature.
  - Now the `Toast` timer is paused when the toast is not visible (e.g., browser tab change).
  - Added support for icons on the `Toast`; by default they appear on the left of the title and can be customized via a custom layout.
  - `addToast` now accepts `loading`, `success` and `error` props to manage async `Toast` messages (pass `preserveIntent: true` to keep intent on success/error).
  - Added a progress bar that can be enabled by passing `showProgress: true` to `addToast` _(disabled for async toasts)_.
  - `showProgress`, `transition`, and `icon` props can be passed to `ToastProvider` globally _(and overridden per toast via `addToast`)_.

### Changed (0.1.5)

- Renamed the `InputAddonAlign` type to `InputAddonAlignment`, keeping `InputAddonAlign` for compatibility.
- Renamed the `SliderSelector` type of the `Carousel` primitive to `CarouselSlideSelector`.
- Renamed the `DurationObjType` of the `Toast` primitive to `ToastDurationMap`, keeping `DurationObjType` for compatibility.

### Fixed (0.1.5)

- `ToastItem` text color resolution failed when given a non-hex color.

### Removed (0.1.5)

- `SliderSelector` type (use `CarouselSlideSelector`).

## [0.1.4]

### Added (0.1.4)

- **Typography:** Added the `Typography` primitive ([#335](https://github.com/lithosui/Lithos_UI/pull/335))
- Added a **ThemeProvider** to synchronize the calls to the new `useTheme` hook _(before useLithosTheme)_ ([#337](https://github.com/lithosui/Lithos_UI/pull/337))
- **Table:** Added the `Table` primitive ([#341](https://github.com/lithosui/Lithos_UI/pull/341))
- **Sidebar:** Added the `Sidebar` primitive ([#346](https://github.com/lithosui/Lithos_UI/pull/346))
- **Pagination:** Added the `Pagination` primitive ([#350](https://github.com/lithosui/Lithos_UI/pull/350))
- **Icons:** Introduced the `Icons` primitive suite and interactive documentation explorer.
  - Standardized wrapper around `react-icons` with unified default geometry (`size: 16`, `strokeWidth: 2`) and design token compatibility.
  - Added `icons.types.ts` defining `IconProps` and `iconDefaults` with backwards-compatible re-exports in `IconBase.tsx`.
  - Exported 44 vector icon components and added `icons` to the CLI registry and component exports.
  - Added interactive Gallery Explorer with real-time name and tag search, size and stroke thickness toggle controls, click-to-copy JSX tags, and expandable pagination with Lithos `Button`.
  - Zero-Gap Rule compliance across the gallery grid using explicit margin and padding math.
  - Comprehensive documentation page with standalone examples (`default`, `withButton`, `sizeAndStroke`, `colorAndToken`), Anatomy code preview, and custom props API reference.
  - Integrated Icons card into the Components Index page.

### Changed (0.1.4)

- **Toast:** Added JSDoc comments to the `Toast` types and the `addToast` function now
  accepts a `label` that is used on the `Toast` close button. ([#357](https://github.com/lithosui/Lithos_UI/pull/357))

### Fixed (0.1.4)

- The `Tooltip` arrow appeared detached from the floating element when using a non-sharp radius.
- **Tabs:** Fixed `TabsList` default variant wrapping behavior by replacing one-dimensional `[&>*:not(:first-child)]:ml-4` with zero-gap compliant `-m-1 [&>*]:m-1` margin distribution. Tab triggers now wrap cleanly across multiple lines on smaller viewports with consistent vertical and horizontal clearance, preventing overlap.

### Removed (0.1.4)

## [0.1.3]

### Added (0.1.3)

### Changed (0.1.3)

### Fixed (0.1.3)

### Removed (0.1.3)

## [0.1.2]

### Added (0.1.2)

- **Skeleton:** Added loading placeholder component suite ([#320](https://github.com/lithosui/Lithos_UI/pull/320)).
- **CLI Installer:** Introduced `lithos-ui init` and `lithos-ui add <component>` zero-dependency installer.
- **Dropdown:** Added the dropdown primitive ([#315](https://github.com/lithosui/Lithos_UI/pull/315)).
- **useListKeyNavigation:** Added hook for 2D keyboard navigation ([#315](https://github.com/lithosui/Lithos_UI/pull/315)).
- Added lithos-ui CSS **z-index variables** ([#329](https://github.com/lithosui/Lithos_UI/pull/329)).
- **Drawer:** Added the drawer primitive ([#332](https://github.com/lithosui/Lithos_UI/pull/332)).
- **Command:** Introduced neo-brutalist Command palette and ⌘K menu primitive suite ([#331](https://github.com/lithosui/Lithos_UI/pull/331)).
- **useMediaQuery:** Added hook to listen to media queries ([#332](https://github.com/lithosui/Lithos_UI/pull/332)).

### Changed (0.1.2)

- **Popover:** Added `role` and `matchTriggerWidth` props, simplifying `Dropdown` and `Select` implementations ([#318](https://github.com/lithosui/Lithos_UI/pull/318), [#327](https://github.com/lithosui/Lithos_UI/pull/327)).
- **PopoverContent:** Added `transitionDuration` prop and `data-status` attribute ([#327](https://github.com/lithosui/Lithos_UI/pull/327), [#322](https://github.com/lithosui/Lithos_UI/pull/332)).
- **Select / Dropdown:** Standardized the inner option item border radius to use the global `--lithos-radius` token.
- **Kbd:** Introduced keyboard keycap and shortcut group UI primitives ([#328](https://github.com/lithosui/Lithos_UI/pull/328)).
- Properly arranged the components and blocks ([#303](https://github.com/lithosui/Lithos_UI/pull/303)).
- Improved the hero title responsiveness ([#305](https://github.com/lithosui/Lithos_UI/pull/305)).

### Fixed (0.1.2)

- **Select:** Fixed empty scrollbar gap rendering issue by removing forced `scrollbar-gutter: stable`.
- Fixed select scrollbar overflow ([#309](https://github.com/lithosui/Lithos_UI/pull/309)).
- Fixed breadcrumb primitive items wrap ([#304](https://github.com/lithosui/Lithos_UI/pull/304)).
- Fixed clipping of border radius on underline tabs ([#302](https://github.com/lithosui/Lithos_UI/pull/302)).
- Fixed invalid type usage on the `PreviewBlock` and the `deriveUsageCode` doc. utility ([#330](https://github.com/lithosui/Lithos_UI/pull/330)).

### Removed (0.1.2)

## [0.1.1]

### Added (0.1.1)

- Tooltip component.

### Changed (0.1.1)

- Comprehensive manual audit and synchronization of component `propsData` documentation with source typings.

### Fixed (0.1.1)

- Fixes for v0.1.0 for the components were made.

### Removed (0.1.1)

## [0.0.0]

### Added (0.0.0)

- Initial pre-1.0 release of Lithos UI as a copy-paste React template repository.
- Zero-Gap layout architecture across landing and docs surfaces using explicit margin/padding spacing.
- YIQ-based automated contrast engine (`getContrastText`) for accent/foreground token selection.
- Universal specificity override system via runtime style injection in `useTheme` (`!important` token rebinding for accent and selection).
- Global physics token utility (`.lithos-click`) for shared brutalist interaction states.
- Initial component set:
  - Blocks: `Hero`, `FeatureGrid`, `Pricing`, `Testimonials`, `FAQ`, `ThemeEngine`.
  - Layout: `Navbar`, `Footer`, `NotFound`, `ComingSoon`.
  - UI primitives: `CodeViewer`, `PreviewBlock`, `ToastProvider`, `Toggle`, `KineticGrid`.
- Documentation routes/pages for introduction, installation, and core primitives (`CodeViewer`, `PreviewBlock`, `Toast`, `Toggle`).
- GitHub Actions CI workflow to lint and build on pushes and pull requests to `main`.

### Changed (0.0.0)

### Fixed (0.0.0)

### Removed (0.0.0)
