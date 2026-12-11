import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { MiniThemeEngine } from '../../../components/ui/MiniThemeEngine'
import { ThemeProvider } from '../../../core/ThemeProvider'
import { describeLithosContract } from '../../helpers/componentContract'

describeLithosContract<HTMLDivElement>({
  name: 'MiniThemeEngine',
  supportsPropsSpread: false,
  renderComponent: (props) => (
    <MemoryRouter>
      <ThemeProvider>
        <MiniThemeEngine defaultOpen {...props} />
      </ThemeProvider>
    </MemoryRouter>
  ),
  labelsCheck: {
    override: { title: 'STYLE STUDIO', openBuilder: 'Launch Studio' },
    assertPresent: (container) => {
      expect(container).toHaveTextContent('STYLE STUDIO')
      expect(container).toHaveTextContent('Launch Studio')
    },
  },
})

describe('MiniThemeEngine', () => {
  it('supports controlled open and onOpenChange', async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()

    render(
      <MemoryRouter>
        <ThemeProvider>
          <MiniThemeEngine open={false} onOpenChange={onOpenChange} />
        </ThemeProvider>
      </MemoryRouter>
    )

    await user.click(screen.getByRole('button', { name: 'Toggle theme engine' }))
    expect(onOpenChange).toHaveBeenCalledWith(true)
  })
})
