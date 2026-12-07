import { renderHook, act, render, screen, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { useControllableState } from '../../core/hooks/useControllableState'
import { mergeLabels } from '../../core/utils/mergeLabels'
import { Presence } from '../../core/components/Presence'
import { Collapse } from '../../core/components/Collapse'

describe('Core Component Standard Primitives', () => {
  it('supports uncontrolled and controlled state in useControllableState', () => {
    const onChange = vi.fn()
    const { result } = renderHook(() =>
      useControllableState({
        defaultValue: 'initial',
        onChange,
      })
    )

    expect(result.current[0]).toBe('initial')

    act(() => {
      result.current[1]('updated')
    })

    expect(result.current[0]).toBe('updated')
    expect(onChange).toHaveBeenCalledWith('updated')

    const controlledOnChange = vi.fn()
    const { result: controlled, rerender } = renderHook(
      ({ val }: { val: string }) =>
        useControllableState({
          value: val,
          defaultValue: 'fallback',
          onChange: controlledOnChange,
        }),
      { initialProps: { val: 'a' } }
    )

    act(() => {
      controlled.current[1]('b')
    })
    expect(controlled.current[0]).toBe('a')
    expect(controlledOnChange).toHaveBeenCalledWith('b')

    rerender({ val: 'b' })
    expect(controlled.current[0]).toBe('b')
  })

  it('merges partial labels while ignoring undefined overrides', () => {
    const defaults = { prev: 'Previous', next: 'Next', close: 'Close' }
    const merged = mergeLabels(defaults, { prev: 'Précédent', next: undefined })

    expect(merged).toEqual({ prev: 'Précédent', next: 'Next', close: 'Close' })
  })

  it('mounts and unmounts children cleanly in Presence when no CSS exit animation runs', async () => {
    const { rerender } = render(
      <Presence present={false}>
        {({ state, ref }) => (
          <div ref={ref} data-state={state}>
            Panel
          </div>
        )}
      </Presence>
    )

    expect(screen.queryByText('Panel')).not.toBeInTheDocument()

    rerender(
      <Presence present>
        {({ state, ref }) => (
          <div ref={ref} data-state={state}>
            Panel
          </div>
        )}
      </Presence>
    )

    expect(screen.getByText('Panel')).toHaveAttribute('data-state', 'open')

    rerender(
      <Presence present={false}>
        {({ state, ref }) => (
          <div ref={ref} data-state={state}>
            Panel
          </div>
        )}
      </Presence>
    )

    await waitFor(() => {
      expect(screen.queryByText('Panel')).not.toBeInTheDocument()
    })
  })

  it('exposes open/closed data-state and aria-hidden in Collapse', () => {
    const { rerender, container } = render(
      <Collapse open={false}>
        <div>Details</div>
      </Collapse>
    )

    const root = container.firstElementChild as HTMLElement
    expect(root).toHaveAttribute('data-state', 'closed')
    expect(root).toHaveAttribute('aria-hidden', 'true')

    rerender(
      <Collapse open>
        <div>Details</div>
      </Collapse>
    )

    expect(root).toHaveAttribute('data-state', 'open')
    expect(root).not.toHaveAttribute('aria-hidden')
  })
})
