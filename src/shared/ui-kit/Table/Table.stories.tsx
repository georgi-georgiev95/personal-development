import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { styled } from '@linaria/react'
import { Table } from './Table'

const Demo = styled.div`
  background: var(--dw-canvas);
  padding: var(--dw-space-4);
  max-block-size: 24rem;

  > [role='region'] {
    max-block-size: 20rem;
  }
`

const columns = [
  'Symbol',
  'Last',
  'Day $',
  'Day %',
  'Bid',
  'Ask',
  'Open',
  'High',
  'Low',
  'Prev. close',
  'Volume',
  'Avg. vol',
  '52W high',
  '52W low',
  'Market cap',
  'P/E',
  'Sector',
  'Exchange',
  'Updated',
] as const

const symbols = [
  {
    symbol: 'ACME',
    name: 'Acme Systems',
    last: 38.72,
    change: 7.24,
    sector: 'Industrials',
  },
  {
    symbol: 'VOD',
    name: 'Vodafone Group',
    last: 17.8,
    change: -1.02,
    sector: 'Telecom',
  },
  {
    symbol: 'XYZ',
    name: 'Example Equity',
    last: 143.45,
    change: 0.19,
    sector: 'Technology',
  },
]

const Scroll = Table.Scroll
const Caption = Table.Caption
const Head = Table.Head
const Body = Table.Body
const Row = Table.Row
const HeaderCell = Table.HeaderCell
const Cell = Table.Cell

function WatchlistExample({
  mode,
  wide,
}: {
  mode: 'dark' | 'light'
  wide?: boolean
}) {
  const [sort, setSort] = useState<'ascending' | 'descending'>('descending')
  const rows = [...symbols].sort((a, b) =>
    sort === 'ascending' ? a.change - b.change : b.change - a.change
  )
  if (!wide) {
    return (
      <Demo data-daywise-theme={mode}>
        <Scroll label="Compact watchlist">
          <Table>
            <Caption>Compact watchlist · mock quotes</Caption>
            <Head>
              <Row>
                <HeaderCell>Symbol</HeaderCell>
                <HeaderCell numeric>Last</HeaderCell>
                <HeaderCell
                  numeric
                  sort={sort}
                  onSort={() =>
                    setSort(sort === 'ascending' ? 'descending' : 'ascending')
                  }
                >
                  Day change %
                </HeaderCell>
              </Row>
            </Head>
            <Body>
              {rows.map((entry) => (
                <Row key={entry.symbol}>
                  <Cell>{entry.symbol}</Cell>
                  <Cell numeric>{entry.last.toFixed(2)}</Cell>
                  <Cell
                    numeric
                    tone={entry.change > 0 ? 'positive' : 'negative'}
                  >
                    {entry.change > 0 ? '+' : ''}
                    {entry.change.toFixed(2)}%
                  </Cell>
                </Row>
              ))}
            </Body>
          </Table>
        </Scroll>
      </Demo>
    )
  }
  return (
    <Demo data-daywise-theme={mode}>
      <Scroll label="19-column equity watchlist">
        <Table layout="wide">
          <Caption>19-column equity watchlist · mock quotes</Caption>
          <Head>
            <Row>
              {columns.map((name, i) => (
                <HeaderCell
                  key={name}
                  pinned={i === 0 ? 'first' : undefined}
                  numeric={i >= 1 && i <= 15}
                  sort={i === 3 ? sort : undefined}
                  onSort={
                    i === 3
                      ? () =>
                          setSort(
                            sort === 'ascending' ? 'descending' : 'ascending'
                          )
                      : undefined
                  }
                >
                  {name}
                </HeaderCell>
              ))}
            </Row>
          </Head>
          <Body>
            {rows.map((entry) => {
              const values = [
                entry.symbol,
                entry.last.toFixed(2),
                ((entry.last * entry.change) / 100).toFixed(2),
                (entry.change > 0 ? '+' : '') + entry.change.toFixed(2) + '%',
                (entry.last - 0.02).toFixed(2),
                (entry.last + 0.02).toFixed(2),
                '—',
                '—',
                '—',
                '—',
                '—',
                '—',
                '—',
                '—',
                '—',
                '—',
                entry.sector,
                'DEMO',
                '15:32:50',
              ]
              return (
                <Row key={entry.symbol}>
                  {values.map((value, i) => (
                    <Cell
                      key={columns[i]}
                      numeric={i >= 1 && i <= 15}
                      pinned={i === 0 ? 'first' : undefined}
                      tone={
                        i === 3
                          ? entry.change > 0
                            ? 'positive'
                            : 'negative'
                          : undefined
                      }
                    >
                      {value}
                    </Cell>
                  ))}
                </Row>
              )
            })}
          </Body>
        </Table>
      </Scroll>
    </Demo>
  )
}

const meta = { title: 'UI-kit/Table', component: Table } satisfies Meta<
  typeof Table
>
export default meta
type Story = StoryObj<typeof meta>

export const CompactDark: Story = {
  render: () => <WatchlistExample mode="dark" />,
}
export const WideDark: Story = {
  render: () => <WatchlistExample wide mode="dark" />,
}
export const WideLight: Story = {
  render: () => <WatchlistExample wide mode="light" />,
}
