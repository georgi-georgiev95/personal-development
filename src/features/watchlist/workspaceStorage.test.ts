import { afterEach, expect, it } from 'vitest'
import {
  defaultWorkspaceState,
  loadWorkspaceState,
  parseWorkspaceState,
  saveWorkspaceState,
  WORKSPACE_STORAGE_KEY,
} from './workspaceStorage'
import { emptyWidget } from './workspaceModel'
afterEach(() => localStorage.removeItem(WORKSPACE_STORAGE_KEY))
it('restores valid workspace names, ratios, active tab, lists and widget configuration', () => {
  const initial = defaultWorkspaceState()
  initial.workspaces[0] = {
    id: 1,
    name: 'Trading',
    ratios: { 'workspace columns': 62 },
    widgets: [
      {
        ...emptyWidget(1),
        listKey: 'private:1',
        query: 'EUR',
        sort: { key: 'change', direction: 'ascending' },
      },
    ],
  }
  initial.workspaces.push({ id: 2, name: 'Research', ratios: {}, widgets: [] })
  initial.activeId = 2
  saveWorkspaceState(initial)
  expect(loadWorkspaceState()).toEqual(initial)
})
it('recovers from invalid storage and drops references to deleted lists', () => {
  localStorage.setItem(WORKSPACE_STORAGE_KEY, '{broken')
  expect(loadWorkspaceState()).toEqual(defaultWorkspaceState())
  const initial = defaultWorkspaceState()
  initial.lists = []
  initial.activeId = 42
  initial.workspaces[0].widgets = [{ ...emptyWidget(1), listKey: 'private:1' }]
  const restored = parseWorkspaceState(initial)
  expect(restored.activeId).toBe(1)
  expect(restored.workspaces[0].widgets[0].listKey).toBe('')
})

it('keeps guest and different signed-in users separate in this browser', () => {
  const alice = defaultWorkspaceState()
  alice.lists[0].name = 'Alice list'
  saveWorkspaceState(alice, 'alice')
  expect(loadWorkspaceState('alice').lists[0].name).toBe('Alice list')
  expect(loadWorkspaceState('bob')).toEqual(defaultWorkspaceState())
  expect(loadWorkspaceState()).toEqual(defaultWorkspaceState())
  localStorage.removeItem(`${WORKSPACE_STORAGE_KEY}:alice`)
})
