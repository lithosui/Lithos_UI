import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { describe, it, expect, vi } from 'vitest'
import { Toggle } from '../../../components/ui/Toggle'
import { describeLithosContract } from '../../helpers/componentContract'

describe('Toggle Component', () => {
  it('renders with default label and supports uncontrolled mode', async () => {
    const user = userEvent.setup()
    render(<Toggle />)

    const button = screen.getByRole('button')
    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByText('Toggle switch')).toBeInTheDocument()

    await user.click(button)
    expect(button).toHaveAttribute('aria-pressed', 'true')
  })

  it('renders with custom labels override', () => {
    render(<Toggle labels={{ label: 'Custom Toggle' }} />)

    expect(screen.getByText('Custom Toggle')).toBeInTheDocument()
    expect(screen.getByRole('button')).toHaveAttribute('aria-label', 'Custom Toggle')
  })

  it('applies correct aria-pressed attribute when controlled', () => {
    const { rerender } = render(<Toggle checked={false} onCheckedChange={vi.fn()} />)
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'false')

    rerender(<Toggle checked={true} onCheckedChange={vi.fn()} />)
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'true')
  })

  it('calls onCheckedChange with next boolean when clicked', async () => {
    const handleCheckedChange = vi.fn()
    const user = userEvent.setup()
    render(<Toggle checked={false} onCheckedChange={handleCheckedChange} />)

    await user.click(screen.getByRole('button'))
    expect(handleCheckedChange).toHaveBeenCalledTimes(1)
    expect(handleCheckedChange).toHaveBeenCalledWith(true)
  })

  it('applies checked styles when checked', () => {
    const { container } = render(<Toggle defaultChecked />)

    const track = container.querySelector('.bg-black')
    const thumb = container.querySelector('.translate-x-2')

    expect(track).toBeInTheDocument()
    expect(thumb).toBeInTheDocument()
  })

  it('applies unchecked styles when unchecked', () => {
    const { container } = render(<Toggle defaultChecked={false} />)

    const track = container.querySelector('.bg-white')
    const thumb = container.querySelector('.translate-x-0')

    expect(track).toBeInTheDocument()
    expect(thumb).toBeInTheDocument()
  })

  it('renders as button type', () => {
    render(<Toggle />)
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
  })

  it('should have no accessibility violations when unchecked and checked', async () => {
    const { container, rerender } = render(<Toggle checked={false} onCheckedChange={vi.fn()} />)
    expect(await axe(container)).toHaveNoViolations()

    rerender(<Toggle checked={true} onCheckedChange={vi.fn()} />)
    expect(await axe(container)).toHaveNoViolations()
  })

  describeLithosContract<HTMLButtonElement>({
    name: 'Toggle',
    renderComponent: (props) => <Toggle {...props} />,
    supportsDisabled: true,
    labelsCheck: {
      override: { label: 'Mode sombre' },
      assertPresent: () => {
        expect(screen.getByRole('button', { name: 'Mode sombre' })).toBeInTheDocument()
      },
    },
  })
})
