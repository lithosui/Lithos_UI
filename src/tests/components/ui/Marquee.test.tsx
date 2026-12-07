import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Marquee } from '../../../components/ui/Marquee'
import { describeLithosContract } from '../../helpers/componentContract'

describe('Marquee Component', () => {
  it('renders children and respects variant/intent/size props', () => {
    const { container } = render(
      <Marquee size="lg" variant="solid" intent="accent">
        <span>Release v0.2.0</span>
      </Marquee>
    )

    const root = container.firstElementChild as HTMLElement
    expect(root).toHaveClass('py-3.5', 'bg-(--lithos-accent)')
    expect(screen.getAllByText('Release v0.2.0').length).toBeGreaterThan(0)
  })

  describeLithosContract<HTMLDivElement>({
    name: 'Marquee',
    renderComponent: (props) => (
      <Marquee {...props}>
        <span>Ticker item</span>
      </Marquee>
    ),
  })
})
