import { useId, useRef, useState } from 'react'
import { Modal, Checkbox, SearchField, Select, Table } from '@/shared/ui-kit'
import type { ThemeMode } from '@/shared/styles/themePreference'
import { instruments, matchesInstrument } from './mockMarket'
import { LookupFilters, LookupGrid, Muted } from './Watchlist.styles'

const { Header, Title, Content, Footer } = Modal
const { Scroll, Head, HeaderCell, Body, Row, Cell } = Table

interface SymbolLookupProps {
  listName: string
  selected: readonly string[]
  onToggle: (id: string, checked: boolean) => void
  onClose: () => void
  mode: ThemeMode
}

export function SymbolLookup({
  listName,
  selected,
  onToggle,
  onClose,
  mode,
}: SymbolLookupProps) {
  const [query, setQuery] = useState('')
  const [market, setMarket] = useState('All')
  const [exchange, setExchange] = useState('All')
  const search = useRef<HTMLInputElement>(null)
  const titleId = useId()
  const matching = instruments.filter((row) =>
    matchesInstrument(row, query, market, exchange)
  )
  const results = matching.slice(0, 50)
  return (
    <Modal
      open
      onOpenChange={onClose}
      variant="panel"
      themeMode={mode}
      labelledBy={titleId}
      initialFocusRef={search}
    >
      <Header>
        <Title id={titleId}>Manage symbols</Title>
        <Muted>{listName}</Muted>
      </Header>
      <Content>
        <SearchField
          ref={search}
          label="Find a symbol"
          value={query}
          placeholder="Search symbols"
          onChange={(event) => setQuery(event.target.value)}
        />
        <LookupFilters>
          <Select
            aria-label="Asset type"
            value={market}
            onChange={(event) => setMarket(event.target.value)}
          >
            <option value="All">All assets</option>
            <option>FX</option>
            <option>Stock</option>
          </Select>
          <Select
            aria-label="Exchange"
            value={exchange}
            onChange={(event) => setExchange(event.target.value)}
          >
            <option value="All">All exchanges</option>
            <option>OTC</option>
            <option>NASDAQ</option>
            <option>NYSE</option>
            <option>DEMO</option>
          </Select>
          <Muted role="status">
            {matching.length > results.length
              ? `First ${results.length} of ${matching.length}`
              : matching.length}{' '}
            results
          </Muted>
        </LookupFilters>
        <LookupGrid>
          <Scroll label="Matching instruments">
            <Table aria-label="Matching instruments">
              <Head>
                <Row>
                  <HeaderCell align="center">In list</HeaderCell>
                  <HeaderCell>Instrument</HeaderCell>
                  <HeaderCell>Market</HeaderCell>
                  <HeaderCell align="end">Status</HeaderCell>
                </Row>
              </Head>
              <Body>
                {results.map((row) => {
                  const checked = selected.includes(row.id)
                  return (
                    <Row key={row.id} selected={checked}>
                      <Cell align="center">
                        <Checkbox
                          aria-label={`Include ${row.symbol}`}
                          checked={checked}
                          onChange={(event) =>
                            onToggle(row.id, event.currentTarget.checked)
                          }
                        />
                      </Cell>
                      <Cell>
                        <strong>{row.symbol}</strong>
                        <Muted>{row.name}</Muted>
                      </Cell>
                      <Cell>{row.market}</Cell>
                      <Cell align="end">
                        {checked ? <Muted>In watchlist</Muted> : null}
                      </Cell>
                    </Row>
                  )
                })}
                {!results.length && (
                  <Row>
                    <Cell colSpan={4}>No matching instruments.</Cell>
                  </Row>
                )}
              </Body>
            </Table>
          </Scroll>
        </LookupGrid>
      </Content>
      <Footer>
        <span>Check to add · Uncheck to remove</span>
        <span>Changes apply immediately</span>
      </Footer>
    </Modal>
  )
}
