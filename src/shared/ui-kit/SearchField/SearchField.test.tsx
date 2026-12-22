import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { it, expect } from 'vitest'
import { SearchField } from './SearchField'
it('supports keyboard input and an accessible name', async () => {
  render(<SearchField label="Find a symbol" />)
  const input = screen.getByRole('searchbox', { name: 'Find a symbol' })
  await userEvent.type(input, 'eur')
  expect(input).toHaveValue('eur')
})
