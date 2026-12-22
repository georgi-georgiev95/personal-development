import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import {
  ActionMenu,
  Button,
  ConfirmDialog,
  Modal,
  Panel,
  TextInput,
  Select,
  SplitPane,
  Spinner,
} from '@/shared/ui-kit'
import { useAuth } from '@/features/auth/components/useAuth'
import { readThemePreference } from '@/shared/styles/themePreference'
import {
  loadWorkspaceState,
  saveWorkspaceState,
  MAX_WIDGETS,
} from './workspaceStorage'
import {
  emptyWidget,
  changeList,
  type Watchlist,
  type WidgetConfig,
  type WorkspaceConfig,
} from './workspaceModel'
import { WatchlistWidget } from './WatchlistWidget'
import {
  Container,
  Grid,
  Muted,
  Subheading,
  Workspace,
  WorkspaceHeader,
  WorkspaceTabs,
  WorkspaceTab,
} from './Watchlist.styles'

const compactQuery = '(max-width: 760px), (max-height: 620px)'
function subscribeCompact(callback: () => void) {
  if (!window.matchMedia) return () => {}
  const query = window.matchMedia(compactQuery)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}
function isCompact() {
  return window.matchMedia?.(compactQuery).matches ?? false
}

function WorkspaceLayout({
  widgets,
  ratios,
  renderWidget,
  onResize,
}: {
  widgets: readonly WidgetConfig[]
  ratios: Readonly<Record<string, number>>
  renderWidget: (widget: WidgetConfig) => ReactNode
  onResize: (key: string, ratio: number) => void
}) {
  if (widgets.length === 1) return renderWidget(widgets[0])
  const split = (
    first: ReactNode,
    second: ReactNode,
    name: string,
    axis: 'horizontal' | 'vertical',
    nestedPanes: readonly ('first' | 'second')[] = []
  ) => (
    <SplitPane
      label={`Resize ${name}`}
      axis={axis}
      first={first}
      second={second}
      initialRatio={ratios[name] ?? 50}
      resetRatio={50}
      minRatio={30}
      maxRatio={70}
      nestedPanes={nestedPanes}
      onResizeEnd={(ratio) => onResize(name, ratio)}
    />
  )
  if (widgets.length === 2)
    return split(
      renderWidget(widgets[0]),
      renderWidget(widgets[1]),
      'workspace columns',
      'horizontal'
    )
  if (widgets.length === 3)
    return split(
      renderWidget(widgets[0]),
      split(
        renderWidget(widgets[1]),
        renderWidget(widgets[2]),
        'right rows',
        'vertical'
      ),
      'workspace columns',
      'horizontal',
      ['second']
    )
  return split(
    split(
      renderWidget(widgets[0]),
      renderWidget(widgets[1]),
      'left rows',
      'vertical'
    ),
    split(
      renderWidget(widgets[2]),
      renderWidget(widgets[3]),
      'right rows',
      'vertical'
    ),
    'workspace columns',
    'horizontal',
    ['first', 'second']
  )
}

export default function WatchlistPage() {
  const { user, loading } = useAuth()
  if (loading) return <Spinner placement="centered" label="Loading workspace" />
  return <WorkspacePage key={user?.uid ?? 'guest'} userId={user?.uid} />
}
function WorkspacePage({ userId }: { userId?: string }) {
  const [initial] = useState(() => loadWorkspaceState(userId))
  const [workspaces, setWorkspaces] = useState<WorkspaceConfig[]>(
    initial.workspaces
  )
  const [activeId, setActiveId] = useState(initial.activeId)
  const [lists, setLists] = useState<Watchlist[]>(initial.lists)
  const [mobileWidget, setMobileWidget] = useState(0)
  const [renameId, setRenameId] = useState<number | null>(null)
  const [nameDraft, setNameDraft] = useState('')
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const renameInput = useRef<HTMLInputElement>(null)
  const nextWorkspaceId = useRef(
    Math.max(0, ...initial.workspaces.map((entry) => entry.id)) + 1
  )
  const nextWidgetId = useRef(
    Math.max(
      0,
      ...initial.workspaces.flatMap((entry) =>
        entry.widgets.map((widget) => widget.id)
      )
    ) + 1
  )
  const nextListId = useRef(
    Math.max(0, ...initial.lists.map((entry) => entry.id)) + 1
  )
  useEffect(
    () =>
      saveWorkspaceState({ version: 1, workspaces, activeId, lists }, userId),
    [workspaces, activeId, lists, userId]
  )
  const compact = useSyncExternalStore(subscribeCompact, isCompact, () => false)
  const workspace =
    workspaces.find((entry) => entry.id === activeId) ?? workspaces[0]

  function updateWorkspace(
    update: (value: WorkspaceConfig) => WorkspaceConfig
  ) {
    setWorkspaces((previous) =>
      previous.map((entry) => (entry.id === activeId ? update(entry) : entry))
    )
  }
  function addWorkspace() {
    const id = nextWorkspaceId.current++
    setWorkspaces((previous) => [
      ...previous,
      { id, name: `Workspace ${id}`, widgets: [], ratios: {} },
    ])
    setActiveId(id)
    setMobileWidget(0)
  }
  function addWidget() {
    if (workspace.widgets.length >= MAX_WIDGETS) return
    const id = nextWidgetId.current++
    updateWorkspace((value) => ({
      ...value,
      widgets: [...value.widgets, emptyWidget(id)],
    }))
    setMobileWidget(id)
  }
  function createList(name: string, symbols: string[] = []) {
    const id = nextListId.current++
    setLists((previous) => [
      ...previous,
      { id, name, symbols: [...new Set(symbols)] },
    ])
    return id
  }
  function toggleSymbol(listId: number, symbol: string, checked: boolean) {
    setLists((previous) =>
      previous.map((entry) =>
        entry.id !== listId
          ? entry
          : {
              ...entry,
              symbols: checked
                ? [...new Set([...entry.symbols, symbol])]
                : entry.symbols.filter((id) => id !== symbol),
            }
      )
    )
  }
  function renameWorkspace() {
    if (!nameDraft.trim() || renameId === null) return
    setWorkspaces((previous) =>
      previous.map((entry) =>
        entry.id === renameId ? { ...entry, name: nameDraft.trim() } : entry
      )
    )
    setRenameId(null)
  }
  function deleteWorkspace() {
    if (deleteId === null || workspaces.length <= 1) return
    const index = workspaces.findIndex((entry) => entry.id === deleteId)
    const remaining = workspaces.filter((entry) => entry.id !== deleteId)
    if (activeId === deleteId) {
      setActiveId(remaining[Math.max(0, index - 1)].id)
      setMobileWidget(0)
    }
    setWorkspaces(remaining)
    setDeleteId(null)
  }
  function deleteList(id: number) {
    setLists((previous) => previous.filter((entry) => entry.id !== id))
    setWorkspaces((previous) =>
      previous.map((entry) => ({
        ...entry,
        widgets: entry.widgets.map((widget) =>
          widget.listKey === `private:${id}` ? changeList(widget, '') : widget
        ),
      }))
    )
  }
  const addItems = [
    { id: 'watchlist', label: 'Watchlist', onSelect: addWidget },
  ]
  const workspaceItems = (entry: WorkspaceConfig) => [
    {
      id: 'rename',
      label: 'Rename workspace',
      onSelect: () => {
        setNameDraft(entry.name)
        setRenameId(entry.id)
      },
    },
    {
      id: 'delete',
      label: 'Delete workspace',
      destructive: true,
      disabled: workspaces.length <= 1,
      onSelect: () => setDeleteId(entry.id),
    },
  ]
  function chooseWorkspace(id: number) {
    setActiveId(id)
    setMobileWidget(0)
  }
  const renderWidget = (widget: WidgetConfig) => (
    <WatchlistWidget
      key={widget.id}
      widget={widget}
      lists={lists}
      onChange={(changed) =>
        updateWorkspace((value) => ({
          ...value,
          widgets: value.widgets.map((entry) =>
            entry.id === changed.id ? changed : entry
          ),
        }))
      }
      onCreateList={createList}
      onToggleSymbol={toggleSymbol}
      onDeleteList={deleteList}
      onRemove={() =>
        updateWorkspace((value) => ({
          ...value,
          widgets: value.widgets.filter((entry) => entry.id !== widget.id),
        }))
      }
    />
  )
  const selectedWidget =
    workspace.widgets.find((entry) => entry.id === mobileWidget) ??
    workspace.widgets[0]

  return (
    <Workspace>
      <Container>
        <WorkspaceHeader>
          <WorkspaceTabs>
            <Panel.Actions aria-label="Workspaces">
              {compact || workspaces.length > 5 ? (
                <>
                  <Select
                    aria-label="Select workspace"
                    value={activeId}
                    onChange={(event) =>
                      chooseWorkspace(Number(event.target.value))
                    }
                  >
                    {workspaces.map((entry) => (
                      <option value={entry.id} key={entry.id}>
                        {entry.name}
                      </option>
                    ))}
                  </Select>
                  <ActionMenu
                    iconOnly
                    label={`${workspace.name} options`}
                    items={workspaceItems(workspace)}
                    align="start"
                  />
                </>
              ) : (
                workspaces.map((entry) => (
                  <WorkspaceTab key={entry.id}>
                    <Button
                      type="button"
                      variant={activeId === entry.id ? 'primary' : 'secondary'}
                      aria-pressed={activeId === entry.id}
                      onClick={() => chooseWorkspace(entry.id)}
                    >
                      {entry.name}
                    </Button>
                    <ActionMenu
                      label={`${entry.name} options`}
                      iconOnly
                      align="start"
                      items={workspaceItems(entry)}
                    />
                  </WorkspaceTab>
                ))
              )}
              <Button type="button" variant="quiet" onClick={addWorkspace}>
                + Workspace
              </Button>
            </Panel.Actions>
          </WorkspaceTabs>
          <Panel.Actions>
            {compact && workspace.widgets.length > 1 && (
              <Select
                aria-label="Select workspace widget"
                value={selectedWidget?.id}
                onChange={(event) =>
                  setMobileWidget(Number(event.target.value))
                }
              >
                {workspace.widgets.map((entry, index) => (
                  <option key={entry.id} value={entry.id}>
                    Watchlist {index + 1}
                  </option>
                ))}
              </Select>
            )}
            <ActionMenu
              label="+ Add widget"
              primary
              items={addItems}
              disabled={workspace.widgets.length >= MAX_WIDGETS}
            />
          </Panel.Actions>
        </WorkspaceHeader>
        <Grid data-workspace-grid="" aria-label={workspace.name}>
          {workspace.widgets.length === 0 ? (
            <Panel.Empty>
              <Panel.EmptyMessage>
                <Subheading>Choose a widget to get started</Subheading>
                <Muted>Build your workspace with the tools you need.</Muted>
                <ActionMenu label="Add widget" items={addItems} />
              </Panel.EmptyMessage>
            </Panel.Empty>
          ) : compact ? (
            renderWidget(selectedWidget)
          ) : (
            <WorkspaceLayout
              key={workspace.id}
              widgets={workspace.widgets}
              ratios={workspace.ratios}
              renderWidget={renderWidget}
              onResize={(name, ratio) =>
                updateWorkspace((value) => ({
                  ...value,
                  ratios: { ...value.ratios, [name]: ratio },
                }))
              }
            />
          )}
        </Grid>
        {renameId !== null && (
          <Modal
            open
            label="Rename workspace"
            onOpenChange={() => setRenameId(null)}
            initialFocusRef={renameInput}
            themeMode={readThemePreference()}
          >
            <Modal.Header>
              <Modal.Title>Rename workspace</Modal.Title>
            </Modal.Header>
            <form
              onSubmit={(event) => {
                event.preventDefault()
                renameWorkspace()
              }}
            >
              <Modal.Content>
                <TextInput
                  ref={renameInput}
                  aria-label="Workspace name"
                  value={nameDraft}
                  maxLength={60}
                  onChange={(event) => setNameDraft(event.target.value)}
                />
              </Modal.Content>
              <Modal.Footer>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setRenameId(null)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={!nameDraft.trim()}>
                  Rename
                </Button>
              </Modal.Footer>
            </form>
          </Modal>
        )}
        <ConfirmDialog
          open={deleteId !== null}
          onOpenChange={() => setDeleteId(null)}
          title="Delete workspace"
          message={`Delete ${workspaces.find((entry) => entry.id === deleteId)?.name ?? 'this workspace'} and its widget layout? Private watchlists will be kept.`}
          confirmLabel="Delete workspace"
          destructive
          onConfirm={deleteWorkspace}
        />
      </Container>
    </Workspace>
  )
}
