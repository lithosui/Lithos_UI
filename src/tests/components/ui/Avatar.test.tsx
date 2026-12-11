import { render, screen, fireEvent } from '@testing-library/react'
import { axe } from 'jest-axe'
import { describe, it, expect } from 'vitest'
import { Avatar, AvatarGroupCount, AvatarGroup } from '../../../components/ui/Avatar'
import { describeLithosContract } from '../../helpers/componentContract'

describe('Avatar', () => {
  it('renders an image when src is provided', () => {
    render(<Avatar src="https://picsum.photos/200" alt="Jane Doe" />)
    expect(screen.getByRole('img', { name: 'Jane Doe' })).toBeInTheDocument()
  })

  it('renders two-letter initials from a two-word alt when src is missing', () => {
    render(<Avatar alt="Jane Doe" />)
    expect(screen.getByText('JD')).toBeInTheDocument()
  })

  it('renders a single-letter initial from a single-word alt', () => {
    render(<Avatar alt="Amy" />)
    expect(screen.getByText('A')).toBeInTheDocument()
  })

  it('falls back to initials when the image fails to load', () => {
    render(<Avatar src="https://broken.example/404.png" alt="Jane Doe" />)
    fireEvent.error(screen.getByRole('img'))
    expect(screen.getByText('JD')).toBeInTheDocument()
  })

  it.each(['solid', 'outlined', 'soft'] as const)('renders the %s variant', (variant) => {
    render(<Avatar variant={variant} alt="Jane Doe" />)
    expect(screen.getByText('JD')).toBeInTheDocument()
  })

  it.each(['sm', 'md', 'lg'] as const)('renders the %s size', (size) => {
    render(<Avatar size={size} alt="Jane Doe" />)
    expect(screen.getByText('JD')).toBeInTheDocument()
  })

  it.each(['solid', 'outlined', 'soft'] as const)('has no accessibility violations — %s variant', async (variant) => {
    const { container } = render(<Avatar variant={variant} src="https://picsum.photos/200" alt="Jane Doe" />)
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('passes className, id, and other native props through to the root element', () => {
    const { container } = render(
      <Avatar alt="Jane Doe" className="custom-class" id="custom-id" data-testid="custom-avatar" />
    )
    const root = container.firstElementChild
    expect(root).toHaveClass('custom-class')
    expect(root).toHaveAttribute('id', 'custom-id')
    expect(root).toHaveAttribute('data-testid', 'custom-avatar')
  })

  describeLithosContract<HTMLSpanElement>({
    name: 'Avatar',
    renderComponent: (props) => <Avatar alt="Jane Doe" variant="solid" {...props} />,
    contrastCheck: {},
  })
})

describe('AvatarGroupCount', () => {
  it('renders the count prefixed with a plus sign', () => {
    render(<AvatarGroupCount count={3} />)
    expect(screen.getByText('+3')).toBeInTheDocument()
  })

  it.each(['sm', 'md', 'lg'] as const)('renders the %s size', (size) => {
    render(<AvatarGroupCount count={5} size={size} />)
    expect(screen.getByText('+5')).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<AvatarGroupCount count={3} />)
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('passes className, id, and other native props through to the root element', () => {
    const { container } = render(
      <AvatarGroupCount count={3} className="custom-class" id="custom-id" data-testid="custom-count" />
    )
    const root = container.firstElementChild
    expect(root).toHaveClass('custom-class')
    expect(root).toHaveAttribute('id', 'custom-id')
    expect(root).toHaveAttribute('data-testid', 'custom-count')
  })
})

describe('AvatarGroup', () => {
  const users = (n: number) => Array.from({ length: n }, (_, i) => ({ alt: `User ${i + 1}` }))

  it('renders every item when count is at or below max', () => {
    render(<AvatarGroup items={users(3)} max={4} />)
    expect(screen.getAllByText(/^U\d?$/).length).toBe(3)
    expect(screen.queryByText(/^\+/)).not.toBeInTheDocument()
  })

  it('shows 10 users as 4 avatars plus a +6 count', () => {
    render(<AvatarGroup items={users(10)} max={4} />)
    expect(screen.getAllByText(/^U\d?$/).length).toBe(4)
    expect(screen.getByText('+6')).toBeInTheDocument()
  })

  it('shows 14 users as 4 avatars plus a +10 count', () => {
    render(<AvatarGroup items={users(14)} max={4} />)
    expect(screen.getAllByText(/^U\d?$/).length).toBe(4)
    expect(screen.getByText('+10')).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<AvatarGroup items={users(10)} max={4} />)
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('passes className, id, and other native props through to the root element', () => {
    const { container } = render(
      <AvatarGroup items={users(3)} className="custom-class" id="custom-id" data-testid="custom-group" />
    )
    const root = container.firstElementChild
    expect(root).toHaveClass('custom-class')
    expect(root).toHaveAttribute('id', 'custom-id')
    expect(root).toHaveAttribute('data-testid', 'custom-group')
  })
})
