import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { describe, it, expect, vi } from 'vitest'
import { Badge } from '../../../components/ui/Badge'
import { colors } from '../../../utils/colors'
import { describeLithosContract } from '../../helpers/componentContract'

// Mock de las utilidades y hooks dependientes
vi.mock('../../../core/useAccentColor', () => ({
  useAccentColor: () => ({ accentColor: '#ff5722' }),
}))

describe('Badge Component', () => {
  it('renders children correctly', () => {
    render(<Badge>New Feature</Badge>)

    expect(screen.getByText('New Feature')).toBeInTheDocument()
  })

  it('applies default variant and size styles correctly', () => {
    render(<Badge>Default Badge</Badge>)

    const badge = screen.getByText('Default Badge')
    expect(badge).toHaveClass('text-sm', 'px-2', 'uppercase', 'font-bold')
    expect(badge).toHaveStyle({
      backgroundColor: '#ffffff',
      color: '#000000',
    })
  })

  it('renders different size styles correctly', () => {
    const { rerender } = render(<Badge size="sm">Small</Badge>)
    expect(screen.getByText('Small')).toHaveClass('text-[0.65rem]', 'px-1.5')

    rerender(<Badge size="md">Medium</Badge>)
    expect(screen.getByText('Medium')).toHaveClass('text-sm', 'px-2')

    rerender(<Badge size="lg">Large</Badge>)
    expect(screen.getByText('Large')).toHaveClass('text-lg', 'px-3')
  })

  it('resolves color for accent variant using useAccentColor', () => {
    render(<Badge intent="accent">Accent</Badge>)

    const badge = screen.getByText('Accent')

    // getYiqValue('#ff5722') -> 131.19 (the color should be #000000)
    expect(badge).toHaveStyle({
      backgroundColor: '#ff5722',
      color: '#000000',
    })
  })

  it('resolves color for predefined intents (e.g. success, danger)', () => {
    const { rerender } = render(<Badge intent="success">Success</Badge>)
    expect(screen.getByText('Success')).toHaveStyle({ backgroundColor: colors.success })

    rerender(<Badge intent="danger">Danger</Badge>)
    expect(screen.getByText('Danger')).toHaveStyle({ backgroundColor: colors.danger })
  })

  it('prioritizes custom color prop over variant color', () => {
    render(
      <Badge intent="success" color="#000000">
        Custom Color
      </Badge>
    )

    const badge = screen.getByText('Custom Color')
    expect(badge).toHaveStyle({
      backgroundColor: '#000000',
      color: '#ffffff',
    })
  })

  it('merges additional custom classNames', () => {
    render(<Badge className="custom-class shadow-lg">Class Test</Badge>)

    const badge = screen.getByText('Class Test')
    expect(badge).toHaveClass('custom-class', 'shadow-lg')
  })

  it('forwards ref to the underlying span element', () => {
    const ref = createRef<HTMLSpanElement | null>()
    render(<Badge ref={ref}>Ref Badge</Badge>)

    expect(ref.current).toBeInstanceOf(HTMLSpanElement)
    expect(ref.current?.textContent).toBe('Ref Badge')
  })

  it('passes through extra HTML attributes', () => {
    render(
      <Badge data-testid="badge-element" id="badge-1">
        Extra Props
      </Badge>
    )

    const badge = screen.getByTestId('badge-element')
    expect(badge).toHaveAttribute('id', 'badge-1')
  })

  it('should have no accessibility violations', async () => {
    const { container } = render(<Badge>Accessible Badge</Badge>)
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  describeLithosContract<HTMLSpanElement>({
    name: 'Badge',
    renderComponent: (props) => <Badge {...props}>Status</Badge>,
    contrastCheck: {},
  })
})
