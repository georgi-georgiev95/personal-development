# Daywise UI Kit

Design references: [watchlist](https://www.figma.com/design/jOmkt9PTGoUnyAB0iZi4wL?node-id=9-2), [20-column grid](https://www.figma.com/design/jOmkt9PTGoUnyAB0iZi4wL?node-id=9-329), and [approved lookup](https://www.figma.com/design/jOmkt9PTGoUnyAB0iZi4wL?node-id=10-1098).

## Public components

- `Modal`: `Modal.Header`, `Modal.Title`, `Modal.Content`, `Modal.Footer`. Use `variant="panel"` and pass the current `themeMode` explicitly because the modal renders in a portal outside the themed screen. Pass `labelledBy` for the title and `initialFocusRef` for the search input.
- `Checkbox`: native keyboard and form behavior. Pass a visible label or an accessible name. Watchlist membership is controlled by the consumer; for a saving state, disable that row's control. The lookup does not need a batch confirmation action.
- `Table`: `Table.Scroll`, `Table.Caption`, `Table.Head`, `Table.HeaderCell`, `Table.Body`, `Table.Row`, `Table.Cell`, and `Table.Foot`. Use `align="center"` for control columns (on both headers and cells). Cells are vertically centered by default. Use `numeric` for tabular figures and end alignment, `tone` for changes, and `sort` with `onSort` for accessible controlled sorting. Use matching `pinned="first"` and `pinned="second"` on the leading headers and data cells of the wide layout. The table owns neither market data nor sort order. Opt into `Table.Scroll wholeCells` for flat watchlist grids: measure the scrollport, fit uniform whole rows and columns to the available space, and snap scrolling to those tracks after accounting for pinned columns and sticky headers. No edge cells are hidden. Ordinary tables retain native scrolling. Compose `Table.Viewport`, `Table.EmptyOverlay`, `Table.CellButton`, and `Table.SortLabel` for consistent grid controls and empty states.

- `Panel`: reusable section with Header and Content, plus Frame, Toolbar, Actions, Empty, EmptyMessage and Status for consistent widget chrome.
- `SearchField`: accessible native search control.
- `TextInput`: labelled text control for names and other non-search inputs.
- `LineChart`: generic SVG line chart for illustrative data.
- `SplitPane`: draggable, keyboard-accessible two-pane grid; nested panes form a rectangular mosaic. During pointer resizing, static Skeleton placeholders hide the real widgets without unmounting them. Double-click a divider to reset it.
- `ActionMenu`: generic accessible toolbar or icon-only action menu. It supports keyboard navigation, disabled/destructive items, Escape and outside dismissal. Use it for adding widget types and managing workspaces and widgets.
- `Spinner`: accessible indeterminate loading status, with `size="small"` for quote cells and `placement="centered"` for a loading widget. For initial structured content, use `Skeleton`; add `aria-busy` to the table or panel while loading.

## Tokens

`src/shared/styles/daywise-theme.css` is the shared source of design tokens. Set `data-daywise-theme="light"` or `"dark"` on a screen's root. Both themes use the same semantic names (surface, border, text, focus, hover, selected, positive, negative). Lower-level tokens cover spacing, radius, type, line height, borders, hit targets, elevation, layer order, and reduced motion. Margins, padding and gaps draw from a shared spacing scale instead of creating three competing scales.

The palette is based on the Figma studies; it is not automatically synchronized with Figma. The mock watchlist app uses the same tokens as the UI Kit. No API credentials or Firebase configuration are changed.

## Review

Run `pnpm storybook` and open **UI-kit → Modal → Panel**, **Checkbox**, and **Table**. The modal story simulates checkbox changes with local state and prevents duplicates by instrument ID. The wide table story demonstrates a 19-column watchlist with horizontal scroll and a sticky Symbol column; company names remain searchable in lookup. The app composes the controls into a configurable, empty-first workspace with versioned browser-local tabs, layouts and lists. The wide watchlist uses `Table.VirtualBody` to render only visible rows plus overscan, with full-list sorting and continuous scrolling. Workspace names, widget arrangements, splitter ratios, watchlist membership, filter and sort settings persist through reload. Workspace settings are isolated by signed-in user or guest on the same browser; no authentication token is stored. Account-level sync and live subscriptions are future feature work.

The watchlist workspace is fixed to viewport height. Only the table region scrolls vertically or horizontally; the chart and controls remain stationary. On narrow screens, selecting a row opens the chart in a drawer.
