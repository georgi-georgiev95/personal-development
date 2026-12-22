import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { it, expect, vi } from 'vitest'
import { SplitPane } from './SplitPane'

it('resizes both orientations using accessible keyboard controls and limits', async () => {
  const user = userEvent.setup()
  const { rerender } = render(
    <SplitPane label="Resize columns" first="A" second="B" initialRatio={65} />
  )
  const divider = screen.getByRole('separator', { name: 'Resize columns' })
  divider.focus()
  expect(divider).toHaveAttribute('aria-orientation', 'vertical')
  await user.keyboard('{ArrowLeft}')
  expect(divider).toHaveAttribute('aria-valuenow', '60')
  await user.keyboard('{End}{ArrowRight}')
  expect(divider).toHaveAttribute('aria-valuenow', '75')
  // jsdom does not implement native pointer capture.
  Object.defineProperty(divider, 'setPointerCapture', { value: vi.fn() })
  await user.dblClick(divider)
  expect(divider).toHaveAttribute('aria-valuenow', '65')
  rerender(
    <SplitPane label="Resize rows" axis="vertical" first="A" second="B" />
  )
  expect(divider).toHaveAttribute('aria-orientation', 'horizontal')
  divider.focus()
  await user.keyboard('{Home}{ArrowUp}')
  expect(divider).toHaveAttribute('aria-valuenow', '25')
  await user.keyboard('{ArrowDown}')
  expect(divider).toHaveAttribute('aria-valuenow', '30')
})

it('previews the resize without unmounting existing content and restores it on cancellation or release', () => {
  const { container } = render(
    <SplitPane
      label="Resize"
      first={<input aria-label="Draft" defaultValue="saved" />}
      second="Chart"
    />
  )
  const divider = screen.getByRole('separator')
  const draft = screen.getByRole('textbox')
  Object.defineProperty(divider, 'setPointerCapture', { value: vi.fn() })
  fireEvent.pointerDown(divider, { pointerId: 1, button: 0 })
  expect(container.querySelectorAll('[data-resize-placeholder]')).toHaveLength(
    2
  )
  expect(draft.closest('[data-resizing]')).toHaveAttribute('inert')
  fireEvent.pointerCancel(divider, { pointerId: 1 })
  expect(container.querySelectorAll('[data-resize-placeholder]')).toHaveLength(
    0
  )
  expect(screen.getByRole('textbox')).toBe(draft)
  expect(draft).toHaveValue('saved')
  fireEvent.pointerDown(divider, { pointerId: 2, button: 0 })
  fireEvent.pointerUp(divider, { pointerId: 2 })
  expect(divider).not.toHaveFocus()
  expect(container.querySelectorAll('[data-resize-placeholder]')).toHaveLength(
    0
  )
  expect(screen.getByRole('textbox')).toBe(draft)
})
