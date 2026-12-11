import { createRef, type ReactElement, type RefObject } from 'react'
import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'

export interface ComponentContractConfig<TElement extends HTMLElement = HTMLElement> {
  /** Display name for the test suite block. */
  name: string
  /** Renders the component with optional props merged on top of sensible defaults. */
  renderComponent: (props?: Record<string, unknown>) => ReactElement
  /** Optional helper to locate the primary element when root isn't `container.firstElementChild`. */
  getPrimaryElement?: (container: HTMLElement) => TElement
  /** Whether the component forwards `ref` to the primary DOM node. @default true */
  supportsRef?: boolean
  /** Whether the component merges `className` last so overrides apply. @default true */
  supportsClassName?: boolean
  /** Whether the component spreads `...props` attributes onto the root/control element. @default true */
  supportsPropsSpread?: boolean
  /** Optional disabled contract check (`disabled` attribute or `aria-disabled="true"`). @default false */
  supportsDisabled?: boolean
  /** Optional `labels` override check. */
  labelsCheck?: {
    propName?: string
    override: Record<string, unknown>
    assertPresent: (container: HTMLElement) => void
  }
  /** Optional custom `HexColor` YIQ contrast check (`#FFFFFF` / `#000000` assertion). */
  contrastCheck?: {
    darkHex?: `#${string}`
    lightHex?: `#${string}`
    getStyledElement?: (container: HTMLElement) => HTMLElement
  }
  /** Optional `jest-axe` configuration overrides (e.g. Floating UI focus guards). */
  axeOptions?: Parameters<typeof axe>[1]
}

const defaultPrimary = <TElement extends HTMLElement>(container: HTMLElement): TElement =>
  container.firstElementChild as TElement

/**
 * Runs the shared Component Standard contract suite for any Lithos UI component.
 */
export const describeLithosContract = <TElement extends HTMLElement = HTMLElement>({
  name,
  renderComponent,
  getPrimaryElement = defaultPrimary,
  supportsRef = true,
  supportsClassName = true,
  supportsPropsSpread = true,
  supportsDisabled = false,
  labelsCheck,
  contrastCheck,
  axeOptions,
}: ComponentContractConfig<TElement>) => {
  describe(`${name} — Lithos Component Contract`, () => {
    if (supportsRef) {
      it('forwards ref to the primary DOM element', () => {
        const ref = createRef<TElement>() as RefObject<TElement>
        const { container } = render(renderComponent({ ref }))
        const target = getPrimaryElement(container)
        expect(ref.current).toBe(target)
      })
    }

    if (supportsClassName) {
      it('merges custom className overrides cleanly', () => {
        const { container } = render(renderComponent({ className: 'lithos-contract-override' }))
        const target = getPrimaryElement(container)
        expect(target).toHaveClass('lithos-contract-override')
      })
    }

    if (supportsPropsSpread) {
      it('passes through standard DOM/ARIA attributes', () => {
        const { container } = render(renderComponent({ 'data-testid': 'lithos-contract-node' }))
        const target = getPrimaryElement(container)
        expect(screen.getByTestId('lithos-contract-node')).toBe(target)
      })
    }

    if (supportsDisabled) {
      it('applies disabled semantics when disabled={true}', () => {
        const { container } = render(renderComponent({ disabled: true }))
        const target = getPrimaryElement(container)
        const isNativelyDisabled = target.hasAttribute('disabled')
        const isAriaDisabled = target.getAttribute('aria-disabled') === 'true'
        expect(isNativelyDisabled || isAriaDisabled).toBe(true)
      })
    }

    if (labelsCheck) {
      it('applies custom labels overrides', () => {
        const key = labelsCheck.propName ?? 'labels'
        const { container } = render(renderComponent({ [key]: labelsCheck.override }))
        labelsCheck.assertPresent(container)
      })
    }

    if (contrastCheck) {
      it('resolves YIQ contrast foreground color for custom HexColor values', () => {
        const darkHex = contrastCheck.darkHex ?? '#111111'
        const lightHex = contrastCheck.lightHex ?? '#00FF00'
        const resolveEl = contrastCheck.getStyledElement ?? getPrimaryElement

        const { container: darkContainer } = render(renderComponent({ color: darkHex }))
        expect(resolveEl(darkContainer)).toHaveStyle({ color: '#FFFFFF' })

        const { container: lightContainer } = render(renderComponent({ color: lightHex }))
        expect(resolveEl(lightContainer)).toHaveStyle({ color: '#000000' })
      })
    }

    it('has zero jest-axe accessibility violations in default state', async () => {
      const { container } = render(renderComponent())
      const results = await axe(container, axeOptions)
      expect(results).toHaveNoViolations()
    })
  })
}
