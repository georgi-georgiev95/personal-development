export interface Instrument {
  id: string
  symbol: string
  name: string
  market: 'FX' | 'Stock'
  exchange: string
  last: number
  change: number
  volume: number
  sector: string
}

const fx = [
  ['EUR/USD', 'Euro / US Dollar', 1.0824, 0.24],
  ['EUR/GBP', 'Euro / British Pound', 0.8552, -0.18],
  ['EUR/JPY', 'Euro / Japanese Yen', 164.38, 0.61],
  ['EUR/CHF', 'Euro / Swiss Franc', 0.9446, 0.09],
  ['EUR/CAD', 'Euro / Canadian Dollar', 1.4826, -0.12],
  ['GBP/USD', 'British Pound / US Dollar', 1.2657, 0.42],
  ['USD/JPY', 'US Dollar / Japanese Yen', 151.86, -0.07],
  ['EUR/AUD', 'Euro / Australian Dollar', 1.6412, 0.33],
] as const

export const fxInstruments: Instrument[] = fx.map(
  ([symbol, name, last, change]) => ({
    id: 'fx:' + symbol,
    symbol,
    name,
    last,
    change,
    market: 'FX',
    exchange: 'OTC',
    volume: 0,
    sector: 'Currency',
  })
)

const stocks = [
  ['ACME', 'Acme Systems', 38.72, 7.24, 'Industrials'],
  ['NVDA', 'NVIDIA', 152.84, 3.47, 'Technology'],
  ['AMZN', 'Amazon', 211.29, 1.92, 'Consumer'],
  ['AAPL', 'Apple Inc.', 198.42, 0.45, 'Technology'],
  ['MSFT', 'Microsoft Corp.', 431.28, 0.16, 'Technology'],
  ['COST', 'Costco', 947.26, 0.04, 'Consumer'],
  ['JPM', 'JPMorgan Chase', 247.32, -0.18, 'Financials'],
  ['V', 'Visa', 330.09, -0.46, 'Financials'],
  ['UNH', 'UnitedHealth', 304.55, -0.77, 'Healthcare'],
  ['XOM', 'Exxon Mobil', 114.02, -1.06, 'Energy'],
  ['DIS', 'Disney', 109.66, -1.34, 'Media'],
  ['F', 'Ford Motor', 11.38, -1.65, 'Industrials'],
] as const

export const stockInstruments: Instrument[] = [
  ...stocks.map(
    ([symbol, name, last, change, sector], index): Instrument => ({
      id: 'stock:' + symbol,
      symbol,
      name,
      last,
      change,
      sector,
      market: 'Stock',
      exchange:
        index < 6 && index !== 0 ? 'NASDAQ' : index === 0 ? 'DEMO' : 'NYSE',
      volume: 4100000 + index * 730000,
    })
  ),
  ...Array.from(
    { length: 3000 - stocks.length },
    (_, index): Instrument => ({
      id: 'demo:' + index,
      symbol: 'D' + String(index + 1).padStart(4, '0'),
      name: 'Example Equity ' + (index + 1),
      last: 10 + ((index * 37) % 35000) / 100,
      change: (((index * 13) % 600) - 300) / 100,
      sector: 'Illustrative',
      market: 'Stock',
      exchange: 'DEMO',
      volume: 100000 + index * 3100,
    })
  ),
]

export const instruments = [...fxInstruments, ...stockInstruments]
export const initialPrivateIds = [
  'fx:EUR/USD',
  'stock:AAPL',
  'fx:EUR/GBP',
  'stock:MSFT',
  'fx:EUR/JPY',
]

export function formatPrice(instrument: Instrument) {
  return instrument.last.toFixed(
    instrument.market === 'FX' ? (instrument.last > 100 ? 3 : 5) : 2
  )
}

export function formatChange(change: number) {
  return (change > 0 ? '+' : '') + change.toFixed(2) + '%'
}

export function quoteTone(change: number) {
  return change > 0 ? 'positive' : change < 0 ? 'negative' : 'neutral'
}

export const equityColumns = [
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

export function equityValues(row: Instrument) {
  if (row.market === 'FX')
    return [
      row.symbol,
      formatPrice(row),
      '—',
      formatChange(row.change),
      ...Array<string>(12).fill('—'),
      row.sector,
      row.exchange,
      'Demo',
    ]
  const close = row.last / (1 + row.change / 100)
  return [
    row.symbol,
    formatPrice(row),
    (row.last - close).toFixed(2),
    formatChange(row.change),
    (row.last - 0.02).toFixed(2),
    (row.last + 0.02).toFixed(2),
    close.toFixed(2),
    (Math.max(close, row.last) * 1.01).toFixed(2),
    (Math.min(close, row.last) * 0.99).toFixed(2),
    close.toFixed(2),
    (row.volume / 1e6).toFixed(2) + 'M',
    ((row.volume * 1.12) / 1e6).toFixed(2) + 'M',
    (row.last * 1.25).toFixed(2),
    (row.last * 0.78).toFixed(2),
    (row.last * 0.82).toFixed(2) + 'B',
    '—',
    row.sector,
    row.exchange,
    'Demo',
  ]
}

export function matchesInstrument(
  row: Instrument,
  query: string,
  market: string,
  exchange: string
) {
  const term = query.trim().toLowerCase()
  return (
    (market === 'All' || row.market === market) &&
    (exchange === 'All' || row.exchange === exchange) &&
    [row.symbol, row.name].some((value) => value.toLowerCase().includes(term))
  )
}
