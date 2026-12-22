import { render, screen } from '@testing-library/react'
import { it, expect } from 'vitest'
import { LineChart } from './LineChart'
it('labels and plots a flat non-empty series without invalid coordinates', () => {
  render(<LineChart values={[3, 3, 3]} label="Demo chart" />)
  const graph = screen.getByRole('img', { name: 'Demo chart' })
  expect(graph.querySelector('polyline')).toHaveAttribute(
    'points',
    '4,60 160,60 316,60'
  )
})
