import { render, screen } from '@testing-library/react'
import { it, expect } from 'vitest'
import { Spinner } from './Spinner'

it('exposes an accessible loading status for inline and centered states', () => {
  const { rerender } = render(<Spinner size="small" label="Loading quote" />)
  const status = screen.getByRole('status', { name: 'Loading quote' })
  expect(status).toHaveAttribute('data-placement', 'inline')
  expect(status.firstElementChild).toHaveAttribute('data-size', 'small')
  rerender(<Spinner size="large" placement="centered" label="Loading widget" />)
  expect(
    screen.getByRole('status', { name: 'Loading widget' })
  ).toHaveAttribute('data-placement', 'centered')
})
