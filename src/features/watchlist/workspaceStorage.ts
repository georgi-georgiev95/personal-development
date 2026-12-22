import { initialPrivateIds } from './mockMarket'
import {
  emptyWidget,
  type ListKey,
  type SortState,
  type Watchlist,
  type WidgetConfig,
  type WorkspaceConfig,
} from './workspaceModel'

export const WORKSPACE_STORAGE_KEY = 'daywise.workspace.v1'
export const MAX_WIDGETS = 4
export interface WorkspaceState {
  version: 1
  workspaces: WorkspaceConfig[]
  activeId: number
  lists: Watchlist[]
}
export function defaultWorkspaceState(): WorkspaceState {
  return {
    version: 1,
    workspaces: [{ id: 1, name: 'Workspace 1', widgets: [], ratios: {} }],
    activeId: 1,
    lists: [{ id: 1, name: 'My Watchlist', symbols: [...initialPrivateIds] }],
  }
}
function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}
function id(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0
}
function name(value: unknown): value is string {
  return (
    typeof value === 'string' && value.trim().length > 0 && value.length <= 60
  )
}
function validSort(value: unknown): SortState | null {
  if (!record(value)) return null
  if (
    (value.key === 'symbol' ||
      value.key === 'last' ||
      value.key === 'change') &&
    (value.direction === 'ascending' || value.direction === 'descending')
  )
    return { key: value.key, direction: value.direction }
  return null
}
export function parseWorkspaceState(value: unknown): WorkspaceState {
  if (
    !record(value) ||
    value.version !== 1 ||
    !Array.isArray(value.workspaces) ||
    !Array.isArray(value.lists)
  )
    return defaultWorkspaceState()
  const listIds = new Set<number>(),
    workspaceIds = new Set<number>(),
    widgetIds = new Set<number>()
  const lists: Watchlist[] = []
  for (const entry of value.lists) {
    if (
      !record(entry) ||
      !id(entry.id) ||
      listIds.has(entry.id) ||
      !name(entry.name) ||
      !Array.isArray(entry.symbols)
    )
      continue
    listIds.add(entry.id)
    lists.push({
      id: entry.id,
      name: entry.name,
      symbols: [
        ...new Set(
          entry.symbols.filter(
            (symbol): symbol is string => typeof symbol === 'string'
          )
        ),
      ],
    })
  }
  const listKeys = new Set<ListKey>([
    '',
    'fx',
    'equities',
    ...lists.map((list): ListKey => `private:${list.id}`),
  ])
  const workspaces: WorkspaceConfig[] = []
  for (const entry of value.workspaces) {
    if (
      !record(entry) ||
      !id(entry.id) ||
      workspaceIds.has(entry.id) ||
      !name(entry.name) ||
      !Array.isArray(entry.widgets)
    )
      continue
    workspaceIds.add(entry.id)
    const widgets: WidgetConfig[] = []
    for (const widget of entry.widgets.slice(0, MAX_WIDGETS)) {
      if (!record(widget) || !id(widget.id) || widgetIds.has(widget.id))
        continue
      widgetIds.add(widget.id)
      const key =
        typeof widget.listKey === 'string' &&
        listKeys.has(widget.listKey as ListKey)
          ? (widget.listKey as ListKey)
          : ''
      widgets.push({
        ...emptyWidget(widget.id),
        listKey: key,
        query: typeof widget.query === 'string' ? widget.query : '',
        sort: validSort(widget.sort),
        simulated: widget.simulated === true,
      })
    }
    const ratios: Record<string, number> = {}
    if (record(entry.ratios))
      for (const key of ['workspace columns', 'left rows', 'right rows']) {
        const ratio = entry.ratios[key]
        if (typeof ratio === 'number' && Number.isFinite(ratio))
          ratios[key] = Math.max(30, Math.min(70, ratio))
      }
    workspaces.push({ id: entry.id, name: entry.name, widgets, ratios })
  }
  if (!workspaces.length) return defaultWorkspaceState()
  return {
    version: 1,
    workspaces,
    activeId:
      id(value.activeId) && workspaceIds.has(value.activeId)
        ? value.activeId
        : workspaces[0].id,
    lists,
  }
}
function storageKey(userId?: string) {
  return userId ? `${WORKSPACE_STORAGE_KEY}:${userId}` : WORKSPACE_STORAGE_KEY
}
export function loadWorkspaceState(userId?: string): WorkspaceState {
  try {
    const saved = localStorage.getItem(storageKey(userId))
    return saved
      ? parseWorkspaceState(JSON.parse(saved))
      : defaultWorkspaceState()
  } catch {
    return defaultWorkspaceState()
  }
}
export function saveWorkspaceState(state: WorkspaceState, userId?: string) {
  try {
    localStorage.setItem(storageKey(userId), JSON.stringify(state))
  } catch {
    /* The workspace remains usable if local storage is unavailable or full. */
  }
}
