import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { ActionMenu } from './ActionMenu'

it('opens, skips disabled options, supports keyboard selection and restores focus', async () => {
  const user = userEvent.setup(),
    add = vi.fn(),
    remove = vi.fn()
  render(
    <ActionMenu
      label="Actions"
      items={[
        { id: 'add', label: 'Add', onSelect: add },
        {
          id: 'disabled',
          label: 'Disabled',
          disabled: true,
          onSelect: vi.fn(),
        },
        { id: 'remove', label: 'Remove', onSelect: remove },
      ]}
    />
  )
  const trigger = screen.getByRole('button', { name: 'Actions' })
  await user.tab()
  await user.keyboard('{Enter}')
  expect(screen.getByRole('menuitem', { name: 'Add' })).toHaveFocus()
  await user.keyboard('{ArrowDown}{Enter}')
  expect(remove).toHaveBeenCalledOnce()
  expect(add).not.toHaveBeenCalled()
  expect(trigger).toHaveFocus()
  expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  await user.keyboard('{ArrowDown}{Escape}')
  expect(trigger).toHaveFocus()
  expect(screen.queryByRole('menu')).not.toBeInTheDocument()
})
