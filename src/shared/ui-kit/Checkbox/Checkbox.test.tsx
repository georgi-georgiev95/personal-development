import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Checkbox } from './Checkbox'

describe('Checkbox', () => {
  it('uses its label and toggles by keyboard', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Checkbox label="EUR/USD" onChange={onChange} />)
    const control = screen.getByRole('checkbox', { name: 'EUR/USD' })

    await user.tab()
    expect(control).toHaveFocus()
    await user.keyboard(' ')
    expect(control).toBeChecked()
    expect(onChange).toHaveBeenCalledOnce()
  })

  it('supports labels without visible text and an initial mixed state', () => {
    const { rerender } = render(
      <Checkbox aria-label="All rows" indeterminate />
    )
    expect(
      screen.getByRole('checkbox', { name: 'All rows' })
    ).toBePartiallyChecked()
    rerender(<Checkbox aria-label="All rows" />)
    expect(
      screen.getByRole('checkbox', { name: 'All rows' })
    ).not.toBePartiallyChecked()
  })

  it('does not toggle while disabled', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Checkbox label="EUR/USD" checked disabled onChange={onChange} />)
    const control = screen.getByRole('checkbox')
    await user.click(control)
    expect(control).toBeChecked()
    expect(onChange).not.toHaveBeenCalled()
  })
})
