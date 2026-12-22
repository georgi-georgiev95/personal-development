import { lazy, Suspense, useMemo, useState } from 'react'
import {
  ActionMenu,
  Button,
  ConfirmDialog,
  LineChart,
  Panel,
  SearchField,
  Select,
  Table,
  TextInput,
  Spinner,
} from '@/shared/ui-kit'
import { readThemePreference } from '@/shared/styles/themePreference'
import {
  equityColumns,
  equityValues,
  formatChange,
  formatPrice,
  fxInstruments,
  instruments,
  quoteTone,
  stockInstruments,
  type Instrument,
} from './mockMarket'
import {
  type ListKey,
  type SortKey,
  type Watchlist,
  type WidgetConfig,
  changeList,
} from './workspaceModel'
import {
  ChartLabels,
  Change,
  Drawer,
  Eyebrow,
  Muted,
  Price,
  PriceLine,
  Side,
  Subheading,
} from './Watchlist.styles'

const SymbolLookup = lazy(() =>
  import('./SymbolLookup').then((module) => ({ default: module.SymbolLookup }))
)
const { Header, Content } = Panel
const { Scroll, Head, HeaderCell, Body, Row, Cell, VirtualBody } = Table
const CHART_POINTS = [
  0.2, 0.1, 0.34, 0.25, 0.54, 0.43, 0.7, 0.6, 0.75, 0.69, 0.94, 1,
]

function Spotlight({
  instrument,
  onClose,
}: {
  instrument: Instrument
  onClose: () => void
}) {
  const values = CHART_POINTS.map((value) =>
    instrument.change < 0 ? 1 - value : value
  )
  return (
    <Side>
      <Panel aria-label="Market spotlight">
        <Header>
          <div>
            <Eyebrow>Market spotlight</Eyebrow>
            <Subheading>{instrument.symbol}</Subheading>
          </div>
          <Button variant="quiet" type="button" onClick={onClose}>
            Close
          </Button>
        </Header>
        <Content>
          <PriceLine>
            <Price>{formatPrice(instrument)}</Price>
            <Change data-tone={quoteTone(instrument.change)}>
              {formatChange(instrument.change)}
            </Change>
          </PriceLine>
          <LineChart
            values={values}
            label={`Illustrative intraday movement for ${instrument.symbol}`}
          />
          <ChartLabels>
            <span>09:00</span>
            <span>12:00</span>
            <span>15:00</span>
            <span>18:00</span>
          </ChartLabels>
        </Content>
      </Panel>
    </Side>
  )
}

interface WatchlistWidgetProps {
  widget: WidgetConfig
  lists: readonly Watchlist[]
  onChange: (widget: WidgetConfig) => void
  onCreateList: (name: string, symbols?: string[]) => number
  onToggleSymbol: (listId: number, symbol: string, checked: boolean) => void
  onDeleteList: (listId: number) => void
  onRemove: () => void
}

export function WatchlistWidget({
  widget,
  lists,
  onChange,
  onCreateList,
  onToggleSymbol,
  onDeleteList,
  onRemove,
}: WatchlistWidgetProps) {
  const { listKey, query, sort, simulated } = widget
  const [creating, setCreating] = useState(false)
  const [newName, setNewName] = useState('')
  const [lookup, setLookup] = useState(false)
  const [deletePending, setDeletePending] = useState(false)
  const [selectedId, setSelectedId] = useState('')
  const list = lists.find((entry) => `private:${entry.id}` === listKey)
  const title =
    listKey === 'fx'
      ? 'Major currencies'
      : listKey === 'equities'
        ? 'Russell 3000-style watchlist'
        : (list?.name ?? 'Watchlist')
  const source = useMemo(() => {
    if (listKey === 'fx') return fxInstruments
    if (listKey === 'equities') return stockInstruments
    if (!list) return []
    const selected = new Set(list.symbols)
    return instruments.filter((row) => selected.has(row.id))
  }, [listKey, list])
  const rows = useMemo(() => {
    const simulatedId =
      listKey === 'equities' || source.some((row) => row.id === 'demo:1000')
        ? 'demo:1000'
        : source.some((row) => row.id === 'fx:EUR/GBP')
          ? 'fx:EUR/GBP'
          : source[0]?.id
    const normalized = query.trim().toLowerCase()
    const filtered = source
      .map((row) =>
        simulated && row.id === simulatedId
          ? { ...row, change: 8.31, last: row.last * 1.08 }
          : row
      )
      .filter((row) =>
        [row.symbol, row.name].some((value) =>
          value.toLowerCase().includes(normalized)
        )
      )
    if (sort)
      filtered.sort((a, b) => {
        const difference =
          sort.key === 'symbol'
            ? a.symbol.localeCompare(b.symbol)
            : a[sort.key] - b[sort.key]
        return (
          (sort.direction === 'ascending' ? difference : -difference) ||
          a.id.localeCompare(b.id)
        )
      })
    return filtered
  }, [listKey, source, query, sort, simulated])
  const focused = rows.find((row) => row.id === selectedId)
  const sortDirection = (key: SortKey) =>
    sort?.key === key ? sort.direction : undefined
  const changeSort = (key: SortKey) =>
    onChange({
      ...widget,
      sort:
        sort?.key === key
          ? sort.direction === 'descending'
            ? { key, direction: 'ascending' }
            : null
          : { key, direction: 'descending' },
    })
  const selectList = (next: ListKey) => {
    setSelectedId('')
    setLookup(false)
    setCreating(false)
    onChange(changeList(widget, next))
  }
  function createList(name: string, symbols?: string[]) {
    const id = onCreateList(name, symbols)
    selectList(`private:${id}`)
    setNewName('')
  }
  const scrollKey = `${listKey}:${query}:${sort?.key ?? ''}:${sort?.direction ?? ''}`
  const symbolButton = (row: Instrument) => (
    <Table.CellButton
      type="button"
      aria-pressed={selectedId === row.id}
      onClick={() =>
        setSelectedId((previous) => (previous === row.id ? '' : row.id))
      }
    >
      {row.symbol}
    </Table.CellButton>
  )
  const wideRow = (index: number) => {
    const row = rows[index]
    return (
      <Row
        key={row.id}
        aria-rowindex={index + 2}
        selected={selectedId === row.id}
      >
        {equityValues(row).map((value, i) => (
          <Cell
            key={equityColumns[i]}
            pinned={i === 0 ? 'first' : undefined}
            numeric={i >= 1 && i <= 15}
            tone={i === 2 || i === 3 ? quoteTone(row.change) : undefined}
          >
            {i === 0 ? symbolButton(row) : value}
          </Cell>
        ))}
      </Row>
    )
  }
  const columns = equityColumns.length
  const copyList = () =>
    createList(
      `${title} copy`,
      source.map((row) => row.id)
    )
  const toggleQuote = () => onChange({ ...widget, simulated: !simulated })
  const menuItems = [
    ...(listKey
      ? [
          {
            id: 'simulate',
            label: simulated ? 'Reset quote' : 'Simulate quote',
            onSelect: toggleQuote,
          },
          ...(list
            ? [
                {
                  id: 'add-symbol',
                  label: 'Add symbol',
                  onSelect: () => setLookup(true),
                },
              ]
            : [{ id: 'copy', label: 'Copy list', onSelect: copyList }]),
        ]
      : []),
    ...(list
      ? [
          {
            id: 'delete-list',
            label: 'Delete watchlist',
            destructive: true,
            onSelect: () => setDeletePending(true),
          },
        ]
      : []),
    { id: 'remove-widget', label: 'Remove widget', onSelect: onRemove },
  ]

  return (
    <Panel.Frame data-watchlist-widget="">
      <Panel aria-label={title} data-watchlist-panel="">
        <Header>
          <Panel.Toolbar>
            <Select
              aria-label="Select watchlist"
              value={listKey}
              onChange={(event) => {
                if (event.target.value === 'create') {
                  setCreating(true)
                  setNewName('')
                  return
                }
                selectList(event.target.value as ListKey)
              }}
            >
              <option value="">Choose watchlist…</option>
              <optgroup label="Public">
                <option value="fx">Major currencies</option>
                <option value="equities">Russell 3000-style watchlist</option>
              </optgroup>
              <optgroup label="Private">
                {lists.map((entry) => (
                  <option key={entry.id} value={`private:${entry.id}`}>
                    {entry.name}
                  </option>
                ))}
                <option value="create">+ Create watchlist</option>
              </optgroup>
            </Select>
            {listKey && (
              <>
                <SearchField
                  label="Filter watchlist"
                  placeholder="Filter this list"
                  value={query}
                  onChange={(event) =>
                    onChange({ ...widget, query: event.target.value })
                  }
                />
                <Panel.Actions data-overflow-action="">
                  <Button
                    type="button"
                    variant={sort?.key === 'change' ? 'primary' : 'secondary'}
                    aria-pressed={sort?.key === 'change'}
                    onClick={() => changeSort('change')}
                  >
                    <Table.SortLabel>
                      <span>% change</span>
                      <Table.SortIndicator
                        direction={sortDirection('change')}
                      />
                    </Table.SortLabel>
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={toggleQuote}
                  >
                    {simulated ? 'Reset quote' : 'Simulate quote'}
                  </Button>
                  {list ? (
                    <>
                      <Button type="button" onClick={() => setLookup(true)}>
                        + Add symbol
                      </Button>
                    </>
                  ) : (
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={copyList}
                    >
                      Copy list
                    </Button>
                  )}
                </Panel.Actions>
              </>
            )}
          </Panel.Toolbar>
          <Panel.Actions>
            <ActionMenu
              label="Watchlist widget options"
              iconOnly
              items={menuItems}
            />
          </Panel.Actions>
        </Header>
        <Content data-watchlist-content="">
          {creating && (
            <form
              onSubmit={(event) => {
                event.preventDefault()
                if (newName.trim()) createList(newName.trim())
              }}
            >
              <Panel.Actions>
                <TextInput
                  aria-label="Watchlist name"
                  placeholder="Watchlist name"
                  maxLength={60}
                  value={newName}
                  onChange={(event) => setNewName(event.target.value)}
                />
                <Button type="submit" disabled={!newName.trim()}>
                  Create
                </Button>
                <Button
                  type="button"
                  variant="quiet"
                  onClick={() => setCreating(false)}
                >
                  Cancel
                </Button>
              </Panel.Actions>
            </form>
          )}
          {!listKey ? (
            <Panel.Empty>
              <Panel.EmptyMessage>
                <Subheading>Choose a watchlist to begin</Subheading>
              </Panel.EmptyMessage>
            </Panel.Empty>
          ) : (
            <>
              <Table.Viewport>
                <Scroll
                  key={scrollKey}
                  wholeCells
                  virtualized
                  label={`${title} instruments`}
                >
                  <Table
                    layout="wide"
                    aria-label={`${title} instruments`}
                    aria-rowcount={rows.length + 1}
                  >
                    <Head>
                      <Row aria-rowindex={1}>
                        {equityColumns.map((name, i) => {
                          const key: SortKey | undefined =
                            name === 'Symbol'
                              ? 'symbol'
                              : name === 'Last'
                                ? 'last'
                                : name === 'Day %'
                                  ? 'change'
                                  : undefined
                          return (
                            <HeaderCell
                              key={name}
                              pinned={i === 0 ? 'first' : undefined}
                              numeric={i >= 1 && i <= 15}
                              sort={key ? sortDirection(key) : undefined}
                              onSort={key ? () => changeSort(key) : undefined}
                            >
                              {name}
                            </HeaderCell>
                          )
                        })}
                      </Row>
                    </Head>
                    {rows.length ? (
                      <VirtualBody
                        rowCount={rows.length}
                        columnCount={columns}
                        renderRow={wideRow}
                      />
                    ) : (
                      <Body />
                    )}
                  </Table>
                </Scroll>
                {!rows.length && (
                  <Table.EmptyOverlay>
                    <Panel.EmptyMessage>
                      <Subheading>
                        {query ? 'No matching instruments' : 'No symbols yet'}
                      </Subheading>
                      <Muted>
                        {query
                          ? 'Try another filter.'
                          : 'Add instruments to your watchlist.'}
                      </Muted>
                      {list && !query && (
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={() => setLookup(true)}
                        >
                          Add symbols
                        </Button>
                      )}
                    </Panel.EmptyMessage>
                  </Table.EmptyOverlay>
                )}
              </Table.Viewport>
              <Panel.Status>
                <span>
                  {rows.length.toLocaleString('en-US')} of{' '}
                  {source.length.toLocaleString('en-US')} symbols
                </span>
              </Panel.Status>
            </>
          )}
        </Content>
      </Panel>
      <ConfirmDialog
        open={deletePending && Boolean(list)}
        onOpenChange={setDeletePending}
        title="Delete watchlist"
        message={`Delete ${list?.name ?? 'this private watchlist'}? It will be removed from every widget using it.`}
        destructive
        confirmLabel="Delete watchlist"
        onConfirm={() => {
          if (list) onDeleteList(list.id)
          setLookup(false)
          setSelectedId('')
        }}
      />
      {focused && (
        <Drawer>
          <Spotlight instrument={focused} onClose={() => setSelectedId('')} />
        </Drawer>
      )}
      {lookup && list && (
        <Suspense fallback={<Spinner label="Loading symbol lookup" />}>
          <SymbolLookup
            listName={list.name}
            selected={list.symbols}
            onToggle={(id, checked) => onToggleSymbol(list.id, id, checked)}
            mode={readThemePreference()}
            onClose={() => setLookup(false)}
          />
        </Suspense>
      )}
    </Panel.Frame>
  )
}
