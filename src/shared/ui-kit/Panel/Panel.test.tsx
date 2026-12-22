import { render, screen, within } from '@testing-library/react'
import { it, expect } from 'vitest'
import { Panel } from './Panel'
it('composes a labelled region', () => {
  render(
    <Panel aria-label="Market">
      <Panel.Header>Spotlight</Panel.Header>
      <Panel.Content>EUR/USD</Panel.Content>
    </Panel>
  )
  expect(
    within(screen.getByRole('region', { name: 'Market' })).getByText('EUR/USD')
  ).toBeInTheDocument()
})

it('composes reusable widget chrome and empty state', () => {
  render(
    <Panel.Frame>
      <Panel aria-label="Widget">
        <Panel.Header>
          <Panel.Toolbar>Controls</Panel.Toolbar>
        </Panel.Header>
        <Panel.Content>
          <Panel.Empty>
            <Panel.EmptyMessage>Choose a list</Panel.EmptyMessage>
          </Panel.Empty>
          <Panel.Status>0 symbols</Panel.Status>
        </Panel.Content>
      </Panel>
    </Panel.Frame>
  )
  const region = screen.getByRole('region', { name: 'Widget' })
  expect(within(region).getByText('Choose a list')).toBeInTheDocument()
  expect(within(region).getByText('0 symbols')).toBeInTheDocument()
})
