import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Table } from './Table'

const Scroll = Table.Scroll
const Caption = Table.Caption
const Head = Table.Head
const Body = Table.Body
const Row = Table.Row
const HeaderCell = Table.HeaderCell
const Cell = Table.Cell

describe('Table', () => {
  it('renders a labelled scroll region and native table semantics', () => {
    render(
      <Scroll label="Rates">
        <Table layout="wide">
          <Caption>FX Majors</Caption>
          <Head>
            <Row>
              <HeaderCell pinned="first">Pair</HeaderCell>
              <HeaderCell numeric>Rate</HeaderCell>
              <HeaderCell align="center">In list</HeaderCell>
            </Row>
          </Head>
          <Body>
            <Row selected>
              <Cell pinned="first">EUR/USD</Cell>
              <Cell numeric>1.08240</Cell>
              <Cell align="center">Yes</Cell>
            </Row>
          </Body>
        </Table>
      </Scroll>
    )

    const region = screen.getByRole('region', { name: 'Rates' })
    expect(region).toHaveAttribute('tabindex', '0')
    const table = within(region).getByRole('table', { name: 'FX Majors' })
    expect(table).toHaveAttribute('data-layout', 'wide')
    expect(
      within(table).getByRole('columnheader', { name: 'Pair' })
    ).toHaveAttribute('scope', 'col')
    expect(
      within(table).getByRole('cell', { name: 'EUR/USD' })
    ).toHaveAttribute('data-pin', 'first')
    expect(
      within(table).getByRole('cell', { name: '1.08240' })
    ).toHaveAttribute('data-align', 'end')
    expect(
      within(table).getByRole('columnheader', { name: 'In list' })
    ).toHaveAttribute('data-align', 'center')
    expect(within(table).getByRole('cell', { name: 'Yes' })).toHaveAttribute(
      'data-align',
      'center'
    )
  })

  it('enables complete-cell scrolling only when requested', () => {
    const { rerender } = render(
      <Scroll label="Rates" wholeCells>
        <Table />
      </Scroll>
    )
    expect(screen.getByRole('region', { name: 'Rates' })).toHaveAttribute(
      'data-whole-cells',
      'true'
    )
    rerender(
      <Scroll label="Rates">
        <Table />
      </Scroll>
    )
    expect(screen.getByRole('region', { name: 'Rates' })).not.toHaveAttribute(
      'data-whole-cells'
    )
  })

  it('makes a sorted header keyboard-operable without owning sort state', async () => {
    const user = userEvent.setup()
    const onSort = vi.fn()
    render(
      <Table>
        <Head>
          <Row>
            <HeaderCell numeric sort="descending" onSort={onSort}>
              Day change %
            </HeaderCell>
          </Row>
        </Head>
      </Table>
    )
    expect(screen.getByRole('columnheader')).toHaveAttribute(
      'aria-sort',
      'descending'
    )
    const sortButton = screen.getByRole('button', { name: 'Day change %' })
    expect(sortButton.querySelector('svg')).toHaveAttribute(
      'data-sort-direction',
      'descending'
    )
    expect(sortButton.querySelector('svg')).toHaveAttribute(
      'aria-hidden',
      'true'
    )
    await user.tab()
    expect(sortButton).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(onSort).toHaveBeenCalledOnce()
  })
})
