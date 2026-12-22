import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { it, expect } from 'vitest'
import { TextInput } from './TextInput'
it('accepts text with an accessible label', async () => {
  render(<TextInput aria-label="Name" />)
  const input = screen.getByRole('textbox', { name: 'Name' })
  await userEvent.type(input, 'Workspace')
  expect(input).toHaveValue('Workspace')
})
