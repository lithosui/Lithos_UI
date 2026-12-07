import { createRef } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { describe, expect, it, vi } from 'vitest'
import { Pagination } from '../../../components/ui/Pagination'
import { BasicPagination } from '../../../docs/examples/pagination/BasicPagination'
import { describeLithosContract } from '../../helpers/componentContract'

describeLithosContract<HTMLElement>({
  name: 'Pagination',
  renderComponent: (props) => <Pagination count={5} defaultValue={2} {...props} />,
  labelsCheck: {
    override: { next: 'Next', previous: 'Prev' },
    assertPresent: (container) => {
      expect(container.querySelector('[aria-label="Next"]')).toBeInTheDocument()
      expect(container.querySelector('[aria-label="Prev"]')).toBeInTheDocument()
    },
  },
})

describe('Pagination', () => {
  it('places a centered ellipsis between the first and last page groups', () => {
    render(<Pagination count={6} defaultValue={2} />)
    const items = screen.getAllByRole('listitem').slice(2, -2)
    expect(items.map((item) => item.textContent)).toEqual(['1', '2', '···', '5', '6'])
    expect(screen.getByText('···')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByText('···')).toHaveClass('items-center', 'justify-center')
  })

  it('renders a small page group for a large page count', () => {
    const { container, rerender } = render(<Pagination count={1000000} value={500000} />)
    const nav = container.querySelector('[data-slot="pagination"]')!
    expect(nav.querySelector('[aria-current="page"]')).toHaveTextContent('500000')
    expect(nav.querySelectorAll('button').length).toBeLessThanOrEqual(9)
    expect(nav.querySelectorAll('ul > li > span[aria-hidden="true"]')).toHaveLength(1)
    rerender(<Pagination count={1000000} value={500001} />)
    expect(nav.querySelector('[aria-current="page"]')).toHaveTextContent('500001')
  })

  it('jumps directly to the last and first pages and respects their boundaries', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Pagination count={12} onValueChange={onValueChange} />)
    expect(screen.getByRole('button', { name: 'First page' })).toBeDisabled()
    await user.click(screen.getByRole('button', { name: 'Last page' }))
    expect(screen.getByRole('status')).toHaveTextContent('Page 12 of 12')
    expect(onValueChange).toHaveBeenLastCalledWith(12)
    expect(screen.getByRole('button', { name: 'Last page' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled()
    const first = screen.getByRole('button', { name: 'First page' })
    first.focus()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('status')).toHaveTextContent('Page 1 of 12')
    expect(onValueChange).toHaveBeenLastCalledWith(1)
    expect(onValueChange).toHaveBeenCalledTimes(2)
  })

  it('can hide fast navigation while retaining previous and next controls', () => {
    render(<Pagination count={5} showEdges={false} />)
    expect(screen.queryByRole('button', { name: 'First page' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Last page' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Next page' })).toBeEnabled()
  })

  it('changes pages without passing either boundary', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Pagination count={6} onValueChange={onValueChange} />)
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled()
    await user.click(screen.getByRole('button', { name: 'Next page' }))
    expect(onValueChange).toHaveBeenLastCalledWith(2)
    await user.click(screen.getByRole('button', { name: 'Go to page 6' }))
    expect(screen.getByRole('status')).toHaveTextContent('Page 6 of 6')
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled()
    await user.click(screen.getByRole('button', { name: 'Previous page' }))
    expect(onValueChange).toHaveBeenLastCalledWith(5)
  })

  it('waits for controlled page updates and ignores repeated selections', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { rerender } = render(<Pagination count={6} value={2} onValueChange={onValueChange} />)
    await user.click(screen.getByRole('button', { name: 'Next page' }))
    expect(onValueChange).toHaveBeenCalledWith(3)
    expect(screen.getByRole('button', { current: 'page' })).toHaveTextContent('2')
    rerender(<Pagination count={6} value={3} onValueChange={onValueChange} />)
    await user.click(screen.getByRole('button', { current: 'page' }))
    expect(onValueChange).toHaveBeenCalledTimes(1)
  })

  it('clamps uncontrolled state when count shrinks without restoring a stale page', () => {
    const onValueChange = vi.fn()
    const { rerender } = render(<Pagination count={20} defaultValue={18} onValueChange={onValueChange} />)
    rerender(<Pagination count={3} onValueChange={onValueChange} />)
    expect(screen.getByRole('status')).toHaveTextContent('Page 3 of 3')
    rerender(<Pagination count={20} onValueChange={onValueChange} />)
    expect(screen.getByRole('status')).toHaveTextContent('Page 3 of 20')
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it.each([0, -1, Number.NaN, Infinity])('handles invalid or empty counts: %s', (count) => {
    const onValueChange = vi.fn()
    render(<Pagination count={count} display="progress" onValueChange={onValueChange} />)
    expect(screen.getByRole('status')).toHaveTextContent('Page 0 of 0')
    screen.getAllByRole('button').forEach((button) => {
      expect(button).toBeDisabled()
      fireEvent.click(button)
    })
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('supports keyboard selection, retains focus, and never submits the form', async () => {
    const user = userEvent.setup()
    const submit = vi.fn((event) => event.preventDefault())
    render(
      <form onSubmit={submit}>
        <Pagination count={6} />
      </form>
    )
    const target = screen.getByRole('button', { name: 'Go to page 2' })
    target.focus()
    await user.keyboard('{Enter}')
    expect(target).toHaveAttribute('aria-current', 'page')
    expect(target).toHaveFocus()
    const next = screen.getByRole('button', { name: 'Next page' })
    next.focus()
    await user.keyboard(' ')
    expect(screen.getByRole('status')).toHaveTextContent('Page 3 of 6')
    expect(next).toHaveFocus()
    expect(submit).not.toHaveBeenCalled()
  })

  it.each(['square', 'pill'] as const)('applies the %s shape to page controls', (shape) => {
    render(<Pagination count={5} shape={shape} />)
    expect(screen.getByRole('button', { name: 'Go to page 2' })).toHaveClass(
      shape === 'pill' ? 'rounded-full' : 'rounded-none'
    )
  })

  it('preserves the selected shape in track style', () => {
    render(<Pagination count={5} display="track" shape="pill" />)
    expect(screen.getByRole('button', { name: 'Go to page 2' })).toHaveClass('rounded-full')
  })

  it.each([
    ['left', 'justify-start'],
    ['center', 'justify-center'],
    ['right', 'justify-end'],
  ] as const)('aligns to the %s of its container', (position, className) => {
    render(<Pagination count={5} position={position} />)
    expect(screen.getByRole('list')).toHaveClass(className)
  })

  it('forwards native nav props and ref', () => {
    const ref = createRef<HTMLElement>()
    render(<Pagination ref={ref} count={5} aria-label="Results" dir="rtl" className="text-red-600" />)
    expect(ref.current).toBe(screen.getByRole('navigation', { name: 'Results' }))
    expect(ref.current).toHaveAttribute('dir', 'rtl')
    expect(ref.current).toHaveClass('text-red-600')
  })

  it.each(['classic', 'dots', 'bordered', 'track', 'compact', 'progress'] as const)(
    'supports page changes and accessible markup for %s',
    async (display) => {
      const user = userEvent.setup()
      const { container } = render(<Pagination count={5} display={display} shape="pill" defaultValue={2} />)
      await user.click(screen.getByRole('button', { name: 'Next page' }))
      expect(screen.getByRole('status')).toHaveTextContent('Page 3 of 5')
      expect(await axe(container)).toHaveNoViolations()
    }
  )

  it('updates the actual records in the controlled example', async () => {
    const user = userEvent.setup()
    render(<BasicPagination />)
    expect(screen.getByText('Project 01')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Next page' }))
    expect(screen.queryByText('Project 01')).not.toBeInTheDocument()
    expect(screen.getByText('Project 04')).toBeInTheDocument()
  })
})
