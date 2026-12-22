import { useId, useRef, useState } from 'react'
import { styled } from '@linaria/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from '@/shared/ui-kit/Checkbox'
import { Table } from '@/shared/ui-kit/Table'
import { SearchField } from '@/shared/ui-kit/SearchField'
import { Modal } from './Modal'

const Preview = styled.div`
  background: var(--dw-canvas);
  color: var(--dw-text);
  padding: var(--dw-space-6);
  font: var(--dw-font-body) / var(--dw-line-body) var(--dw-font-ui);
`

const Trigger = styled.button`
  min-block-size: var(--dw-control-target);
  padding: var(--dw-space-2) var(--dw-space-4);
  border: var(--dw-border-width) solid var(--dw-border-strong);
  border-radius: var(--dw-radius-panel);
  background: var(--dw-surface);
  color: var(--dw-text);
  font: inherit;
  cursor: pointer;
`

const Muted = styled.p`
  color: var(--dw-text-muted);
  margin: var(--dw-space-1) 0 0;
`

const Results = styled.div`
  th:first-child {
    inline-size: var(--dw-table-pin-first);
  }

  th:last-child {
    inline-size: var(--dw-table-pin-first);
  }
`

const Header = Modal.Header
const Title = Modal.Title
const Content = Modal.Content
const Footer = Modal.Footer
const Scroll = Table.Scroll
const Head = Table.Head
const Body = Table.Body
const HeaderCell = Table.HeaderCell
const Row = Table.Row
const Cell = Table.Cell

const demoSymbols = [
  {
    id: 'fx:EURUSD',
    symbol: 'EUR/USD',
    name: 'Euro / US Dollar',
    market: 'FX',
  },
  {
    id: 'fx:EURGBP',
    symbol: 'EUR/GBP',
    name: 'Euro / British Pound',
    market: 'FX',
  },
  {
    id: 'fx:EURJPY',
    symbol: 'EUR/JPY',
    name: 'Euro / Japanese Yen',
    market: 'FX',
  },
  { id: 'demo:ACME', symbol: 'ACME', name: 'Acme Systems', market: 'Stock' },
]

function SymbolLookup({ mode }: { mode: 'dark' | 'light' }) {
  const [open, setOpen] = useState(true)
  const [query, setQuery] = useState('eur')
  const [selected, setSelected] = useState<ReadonlySet<string>>(
    () => new Set(['fx:EURUSD'])
  )
  const search = useRef<HTMLInputElement>(null)
  const titleId = useId()
  const descriptionId = useId()
  const results = demoSymbols.filter((entry) =>
    [entry.symbol, entry.name].some((value) =>
      value.toLowerCase().includes(query.trim().toLowerCase())
    )
  )

  return (
    <Preview data-daywise-theme={mode}>
      <Trigger type="button" onClick={() => setOpen(true)}>
        Manage symbols
      </Trigger>
      <Modal
        open={open}
        onOpenChange={setOpen}
        variant="panel"
        themeMode={mode}
        labelledBy={titleId}
        describedBy={descriptionId}
        initialFocusRef={search}
      >
        <Header>
          <Title id={titleId}>Manage symbols</Title>
          <Muted id={descriptionId}>My Watchlist</Muted>
        </Header>
        <Content>
          <SearchField
            label="Find a symbol"
            ref={search}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <Results>
            <Scroll label="Matching instruments">
              <Table aria-label="Matching instruments">
                <Head>
                  <Row>
                    <HeaderCell align="center">In list</HeaderCell>
                    <HeaderCell>Instrument</HeaderCell>
                    <HeaderCell>Market</HeaderCell>
                  </Row>
                </Head>
                <Body>
                  {results.map(({ id, symbol, name, market }) => (
                    <Row key={id} selected={selected.has(id)}>
                      <Cell align="center">
                        <Checkbox
                          aria-label={`Include ${symbol}`}
                          checked={selected.has(id)}
                          onChange={(event) => {
                            const checked = event.currentTarget.checked
                            setSelected((previous) => {
                              const next = new Set(previous)
                              if (checked) next.add(id)
                              else next.delete(id)
                              return next
                            })
                          }}
                        />
                      </Cell>
                      <Cell>
                        <strong>{symbol}</strong>
                        <br />
                        {name}
                      </Cell>
                      <Cell>{market}</Cell>
                    </Row>
                  ))}
                  {results.length === 0 && (
                    <Row>
                      <Cell colSpan={3}>No matching instruments.</Cell>
                    </Row>
                  )}
                </Body>
              </Table>
            </Scroll>
          </Results>
        </Content>
        <Footer>
          <span>Check to add · Uncheck to remove</span>
          <span>Mock data only</span>
        </Footer>
      </Modal>
    </Preview>
  )
}

const meta = { title: 'UI-kit/Modal/Panel' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const Dark: Story = { render: () => <SymbolLookup mode="dark" /> }
export const Light: Story = { render: () => <SymbolLookup mode="light" /> }
