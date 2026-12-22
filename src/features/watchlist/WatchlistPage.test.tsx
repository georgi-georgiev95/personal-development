import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, it, expect, vi } from 'vitest'
import { WORKSPACE_STORAGE_KEY } from './workspaceStorage'
vi.mock('@/features/auth/components/useAuth', () => ({
  useAuth: () => ({ user: null, loading: false }),
}))
beforeEach(() => localStorage.removeItem(WORKSPACE_STORAGE_KEY))
import WatchlistPage from './WatchlistPage'

async function addWidget(
  user: ReturnType<typeof userEvent.setup>,
  key: string
) {
  await user.click(screen.getByRole('button', { name: '+ Add widget' }))
  await user.click(screen.getByRole('menuitem', { name: 'Watchlist' }))
  const select = screen
    .getAllByRole('combobox', { name: 'Select watchlist' })
    .at(-1)!
  await user.selectOptions(select, key)
  return select
}

it('starts with an empty workspace, adds independent widget tiles and preserves their configurations between tabs', async () => {
  const user = userEvent.setup()
  render(<WatchlistPage />)
  expect(screen.getByText('Choose a widget to get started')).toBeInTheDocument()
  expect(screen.queryByRole('table')).not.toBeInTheDocument()
  await addWidget(user, 'equities')
  await addWidget(user, 'fx')
  expect(
    screen.getByRole('table', {
      name: 'Russell 3000-style watchlist instruments',
    })
  ).toBeInTheDocument()
  expect(
    screen.getByRole('table', { name: 'Major currencies instruments' })
  ).toBeInTheDocument()
  const currency = screen.getByRole('region', { name: 'Major currencies' })
  await user.type(
    within(currency).getByRole('searchbox', { name: 'Filter watchlist' }),
    'EUR/GBP'
  )
  expect(
    within(currency).getByRole('button', { name: 'EUR/GBP' })
  ).toBeInTheDocument()
  expect(
    within(currency).queryByRole('button', { name: 'EUR/USD' })
  ).not.toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: '+ Workspace' }))
  expect(screen.getByText('Choose a widget to get started')).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'Workspace 1' }))
  expect(screen.getAllByRole('table')).toHaveLength(2)
  expect(
    within(screen.getByRole('region', { name: 'Major currencies' })).getByRole(
      'searchbox'
    )
  ).toHaveValue('EUR/GBP')
})

it('sorts the entire 3,000-symbol mock preset and brings an offscreen quote into the virtual window without pagination', async () => {
  const user = userEvent.setup()
  render(<WatchlistPage />)
  await addWidget(user, 'equities')
  const table = screen.getByRole('table', {
    name: 'Russell 3000-style watchlist instruments',
  })
  expect(table).toHaveAttribute('aria-rowcount', '3001')
  expect(within(table).getAllByRole('columnheader')).toHaveLength(19)
  expect(within(table).getAllByRole('row').length).toBeLessThan(30)
  expect(screen.queryByRole('button', { name: 'Next' })).not.toBeInTheDocument()
  expect(within(table).getByRole('button', { name: 'ACME' })).toHaveAttribute(
    'aria-pressed',
    'false'
  )
  expect(
    within(table).queryByRole('button', { name: 'D1001' })
  ).not.toBeInTheDocument()
  await user.click(within(table).getByRole('button', { name: 'Day %' }))
  await user.click(screen.getByRole('button', { name: 'Simulate quote' }))
  const sortedTable = screen.getByRole('table', {
    name: 'Russell 3000-style watchlist instruments',
  })
  const first = within(sortedTable).getAllByRole('row')[1]
  expect(
    within(first).getByRole('button', { name: 'D1001' })
  ).toBeInTheDocument()
  await user.click(within(first).getByRole('button', { name: 'D1001' }))
  expect(
    screen.getByRole('img', {
      name: 'Illustrative intraday movement for D1001',
    })
  ).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'Close' }))
  expect(first).not.toHaveAttribute('data-selected', 'true')
})

it('creates a private watchlist from the widget selector and changes membership immediately', async () => {
  const user = userEvent.setup()
  render(<WatchlistPage />)
  await addWidget(user, 'create')
  await user.type(
    screen.getByRole('textbox', { name: 'Watchlist name' }),
    'Suppliers'
  )
  await user.click(screen.getByRole('button', { name: 'Create' }))
  await user.click(screen.getByRole('button', { name: '+ Add symbol' }))
  const dialog = await screen.findByRole('dialog', { name: 'Manage symbols' })
  const search = within(dialog).getByRole('searchbox', {
    name: 'Find a symbol',
  })
  await user.type(search, 'eur/gbp')
  const checkbox = within(dialog).getByRole('checkbox', {
    name: 'Include EUR/GBP',
  })
  await user.click(checkbox)
  expect(checkbox).toBeChecked()
  await user.keyboard('{Escape}')
  expect(
    within(
      screen.getByRole('table', { name: 'Suppliers instruments' })
    ).getAllByRole('button', { name: 'EUR/GBP' })
  ).toHaveLength(1)
  await user.click(screen.getByRole('button', { name: '+ Add symbol' }))
  const reopened = await screen.findByRole('dialog')
  await user.click(
    within(reopened).getByRole('checkbox', { name: 'Include EUR/GBP' })
  )
  await user.keyboard('{Escape}')
  expect(
    within(
      screen.getByRole('table', { name: 'Suppliers instruments' })
    ).queryByRole('button', { name: 'EUR/GBP' })
  ).not.toBeInTheDocument()
})

it('renames and deletes workspaces with a minimum of one, and restores layout and list membership on remount', async () => {
  const user = userEvent.setup()
  const mounted = render(<WatchlistPage />)
  await user.click(screen.getByRole('button', { name: 'Workspace 1 options' }))
  expect(
    screen.getByRole('menuitem', { name: 'Delete workspace' })
  ).toBeDisabled()
  await user.click(screen.getByRole('menuitem', { name: 'Rename workspace' }))
  await user.clear(screen.getByRole('textbox', { name: 'Workspace name' }))
  await user.type(
    screen.getByRole('textbox', { name: 'Workspace name' }),
    'Trading'
  )
  await user.click(
    within(screen.getByRole('dialog', { name: 'Rename workspace' })).getByRole(
      'button',
      { name: 'Rename' }
    )
  )
  await addWidget(user, 'private:1')
  await user.click(screen.getByRole('button', { name: '+ Workspace' }))
  mounted.unmount()
  render(<WatchlistPage />)
  expect(screen.getByRole('button', { name: 'Workspace 2' })).toHaveAttribute(
    'aria-pressed',
    'true'
  )
  await user.click(screen.getByRole('button', { name: 'Trading' }))
  expect(screen.getByRole('button', { name: 'AAPL' })).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'Workspace 2 options' }))
  await user.click(screen.getByRole('menuitem', { name: 'Delete workspace' }))
  await user.click(
    within(screen.getByRole('dialog', { name: 'Delete workspace' })).getByRole(
      'button',
      { name: 'Delete workspace' }
    )
  )
  expect(
    screen.queryByRole('button', { name: 'Workspace 2' })
  ).not.toBeInTheDocument()
  await user.click(
    screen.getByRole('button', { name: 'Watchlist widget options' })
  )
  await user.click(screen.getByRole('menuitem', { name: 'Delete watchlist' }))
  await user.click(
    within(screen.getByRole('dialog', { name: 'Delete watchlist' })).getByRole(
      'button',
      { name: 'Delete watchlist' }
    )
  )
  expect(screen.getByText('Choose a watchlist to begin')).toBeInTheDocument()
  await user.click(
    screen.getByRole('button', { name: 'Watchlist widget options' })
  )
  await user.click(screen.getByRole('menuitem', { name: 'Remove widget' }))
  expect(screen.getByText('Choose a widget to get started')).toBeInTheDocument()
})
