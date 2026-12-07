import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { describe, it, expect, vi } from 'vitest'
import {
  Dialog,
  DialogHeader,
  DialogTitle,
  DialogBody,
  DialogFooter,
  CustomDialog,
} from '../../../components/ui/Dialog'
import { Button } from '../../../components/ui/Button'
import { describeLithosContract } from '../../helpers/componentContract'

describeLithosContract<HTMLDivElement>({
  name: 'Dialog',
  renderComponent: (props) => (
    <Dialog open onOpenChange={() => {}} title="Contract Dialog" {...props}>
      Body content
    </Dialog>
  ),
  getPrimaryElement: () => document.querySelector('[role="dialog"]') as HTMLDivElement,
  labelsCheck: {
    override: { closeDialog: 'Dismiss modal' },
    assertPresent: () => {
      expect(document.querySelector('[aria-label="Dismiss modal"]')).toBeInTheDocument()
    },
  },
})

const DialogHarness = ({
  onOpenChange = vi.fn(),
  intent = undefined,
}: {
  onOpenChange?: (open: boolean) => void
  intent?: 'danger' | undefined
}) => {
  return (
    <Dialog open onOpenChange={onOpenChange} intent={intent}>
      <DialogHeader>
        <DialogTitle>Edit Profile</DialogTitle>
      </DialogHeader>
      <DialogBody>Body content</DialogBody>
      <DialogFooter>
        <Button variant="plain" onClick={() => onOpenChange(false)}>
          Cancel
        </Button>
        <Button onClick={() => onOpenChange(false)}>Save</Button>
      </DialogFooter>
    </Dialog>
  )
}

describe('Dialog Component', () => {
  it('renders nothing when closed', () => {
    render(
      <Dialog open={false} onOpenChange={vi.fn()}>
        <DialogBody>Hidden content</DialogBody>
      </Dialog>
    )

    expect(screen.queryByText('Hidden content')).not.toBeInTheDocument()
  })

  it('renders children and wires aria-labelledby to the title when open', () => {
    render(<DialogHarness />)

    const dialog = screen.getByRole('dialog')
    const title = screen.getByText('Edit Profile')

    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(dialog).toHaveAttribute('aria-labelledby', title.id)
  })

  it('uses alertdialog role when intent is danger', () => {
    render(<DialogHarness intent="danger" />)

    expect(screen.getByRole('alertdialog')).toBeInTheDocument()
  })

  it('moves focus into the panel on open', () => {
    render(<DialogHarness />)

    expect(screen.getByRole('button', { name: 'Close dialog' })).toHaveFocus()
  })

  it('calls onOpenChange(false) on Escape', async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()

    render(<DialogHarness onOpenChange={onOpenChange} />)
    await user.keyboard('{Escape}')

    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it('calls onOpenChange(false) on backdrop click', async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()

    const { baseElement } = render(<DialogHarness onOpenChange={onOpenChange} />)
    await user.click(baseElement.querySelector('[aria-hidden="true"]')!)

    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it('calls onOpenChange(false) when the header close button is clicked', async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()

    render(<DialogHarness onOpenChange={onOpenChange} />)
    await user.click(screen.getByRole('button', { name: 'Close dialog' }))

    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it('traps Tab focus within the panel', async () => {
    const user = userEvent.setup()

    render(<DialogHarness />)

    const closeButton = screen.getByRole('button', { name: 'Close dialog' })
    const cancelButton = screen.getByRole('button', { name: 'Cancel' })
    const saveButton = screen.getByRole('button', { name: 'Save' })

    expect(closeButton).toHaveFocus()

    await user.tab()
    expect(cancelButton).toHaveFocus()

    await user.tab()
    expect(saveButton).toHaveFocus()

    await user.tab()
    expect(closeButton).toHaveFocus()

    await user.tab({ shift: true })
    expect(saveButton).toHaveFocus()
  })

  it('restores focus to the trigger element on close', () => {
    const trigger = document.createElement('button')
    trigger.textContent = 'Open'
    document.body.appendChild(trigger)
    trigger.focus()
    expect(trigger).toHaveFocus()

    const { unmount } = render(<DialogHarness />)
    unmount()

    expect(trigger).toHaveFocus()
    trigger.remove()
  })

  it('passes a11y audit without violations', async () => {
    const { baseElement } = render(<DialogHarness />)

    const results = await axe(baseElement)
    expect(results).toHaveNoViolations()
  })

  it('applies the size max-width class', () => {
    render(
      <Dialog open onOpenChange={vi.fn()} size="lg">
        <DialogBody>Content</DialogBody>
      </Dialog>
    )

    expect(screen.getByRole('dialog')).toHaveClass('max-w-2xl')
  })

  it('solid variant drops the hard shadow that outlined keeps', () => {
    const { rerender } = render(
      <Dialog open onOpenChange={vi.fn()} variant="outlined">
        <DialogBody>Content</DialogBody>
      </Dialog>
    )
    expect(screen.getByRole('dialog').className).toMatch(/shadow-/)

    rerender(
      <Dialog open onOpenChange={vi.fn()} variant="solid">
        <DialogBody>Content</DialogBody>
      </Dialog>
    )
    expect(screen.getByRole('dialog').className).not.toMatch(/shadow-/)
    expect(screen.getByRole('dialog').className).toMatch(/border-2/)
  })

  it('hides the close button when DialogHeader hideClose is set', () => {
    render(
      <Dialog open onOpenChange={vi.fn()}>
        <DialogHeader hideClose>
          <DialogTitle>No Close Icon</DialogTitle>
        </DialogHeader>
        <DialogBody>Content</DialogBody>
      </Dialog>
    )

    expect(screen.queryByRole('button', { name: 'Close dialog' })).not.toBeInTheDocument()
  })
})
describe('CustomDialog Component', () => {
  it('calls onOpenChange(false) on Cancel and onAction on action click', async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    const onAction = vi.fn()

    render(
      <CustomDialog
        open
        onOpenChange={onOpenChange}
        onAction={onAction}
        title="Delete Item"
        message="Are you sure?"
        labels={{ action: 'Delete' }}
        offsetColor="#FF0000"
      />
    )

    await user.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(onAction).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Delete' }))
    expect(onAction).toHaveBeenCalledTimes(1)
    expect(onOpenChange).toHaveBeenCalledTimes(1)
  })
})
