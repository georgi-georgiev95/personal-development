export type ListKey = '' | 'fx' | 'equities' | `private:${number}`
export type SortKey = 'symbol' | 'last' | 'change'
export type SortState = { key: SortKey; direction: 'ascending' | 'descending' }
export interface Watchlist {
  id: number
  name: string
  symbols: string[]
}
export interface WidgetConfig {
  id: number
  listKey: ListKey
  query: string
  sort: SortState | null
  simulated: boolean
}
export interface WorkspaceConfig {
  id: number
  name: string
  widgets: WidgetConfig[]
  ratios: Record<string, number>
}
export function emptyWidget(id: number): WidgetConfig {
  return {
    id,
    listKey: '',
    query: '',
    sort: null,
    simulated: false,
  }
}
export function changeList(
  widget: WidgetConfig,
  listKey: ListKey
): WidgetConfig {
  return {
    ...widget,
    listKey,
    query: '',
    sort: null,
    simulated: false,
  }
}
