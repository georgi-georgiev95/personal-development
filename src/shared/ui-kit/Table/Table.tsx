import {
  createContext,
  useContext,
  useLayoutEffect,
  useState,
  type AriaAttributes,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'
import {
  BodyRoot,
  CaptionRoot,
  CellRoot,
  FootRoot,
  HeadRoot,
  HeaderCellRoot,
  RowRoot,
  ScrollRoot,
  SortButton,
  SortIndicatorRoot,
  TableRoot,
  VirtualSpacer,
  Viewport as ViewportRoot,
  EmptyOverlay as EmptyOverlayRoot,
  SortLabel as SortLabelRoot,
  CellButton as CellButtonRoot,
} from './Table.styles'
import { useWholeCells } from './useWholeCells'

interface TableProps extends ComponentPropsWithoutRef<'table'> {
  layout?: 'compact' | 'wide'
}

interface ScrollProps extends Omit<ComponentPropsWithoutRef<'div'>, 'role'> {
  label: string
  wholeCells?: boolean
  virtualized?: boolean
}

interface RowProps extends ComponentPropsWithoutRef<'tr'> {
  selected?: boolean
}

interface CellPresentation {
  align?: 'start' | 'center' | 'end'
  numeric?: boolean
  pinned?: 'first' | 'second'
}

interface CellProps
  extends Omit<ComponentPropsWithoutRef<'td'>, 'align'>, CellPresentation {
  tone?: 'neutral' | 'positive' | 'negative'
}

interface HeaderCellProps
  extends
    Omit<ComponentPropsWithoutRef<'th'>, 'aria-sort' | 'align'>,
    CellPresentation {
  sort?: AriaAttributes['aria-sort']
  onSort?: () => void
}

const ViewportContext = createContext({ first: 0, visibleRows: 12 })

export function Table({ layout = 'compact', ...props }: TableProps) {
  return <TableRoot {...props} data-layout={layout} />
}

// eslint-disable-next-line @typescript-eslint/no-namespace
export namespace Table {
  export const Viewport = ViewportRoot
  export const EmptyOverlay = EmptyOverlayRoot
  export const SortLabel = SortLabelRoot
  export const CellButton = CellButtonRoot

  export function Scroll({
    label,
    tabIndex = 0,
    wholeCells = false,
    virtualized = false,
    onScroll,
    children,
    ...props
  }: ScrollProps) {
    const { ref, fit } = useWholeCells(wholeCells)
    const [first, setFirst] = useState(0)
    useLayoutEffect(() => {
      if (virtualized && ref.current && fit)
        setFirst(Math.max(0, Math.round(ref.current.scrollTop / fit.rowHeight)))
    }, [virtualized, ref, fit])
    return (
      <ScrollRoot
        {...props}
        ref={ref}
        data-whole-cells={wholeCells || undefined}
        $rowHeight={fit?.rowHeight}
        $headerHeight={fit?.headerHeight}
        $columnWidth={fit?.columnWidth}
        $tableWidth={fit?.tableWidth}
        tabIndex={tabIndex}
        role="region"
        aria-label={label}
        onScroll={(event) => {
          if (virtualized)
            setFirst(
              Math.max(
                0,
                Math.round(
                  event.currentTarget.scrollTop / (fit?.rowHeight ?? 34)
                )
              )
            )
          onScroll?.(event)
        }}
      >
        <ViewportContext.Provider
          value={{ first, visibleRows: fit?.visibleRows ?? 12 }}
        >
          {children}
        </ViewportContext.Provider>
      </ScrollRoot>
    )
  }

  export function Caption(props: ComponentPropsWithoutRef<'caption'>) {
    return <CaptionRoot {...props} />
  }

  export function Head(props: ComponentPropsWithoutRef<'thead'>) {
    return <HeadRoot {...props} />
  }

  export function Body(props: ComponentPropsWithoutRef<'tbody'>) {
    return <BodyRoot {...props} />
  }

  export function VirtualBody({
    rowCount,
    columnCount,
    renderRow,
    overscan = 4,
  }: {
    rowCount: number
    columnCount: number
    renderRow: (index: number) => ReactNode
    overscan?: number
  }) {
    const { first, visibleRows } = useContext(ViewportContext)
    const start = Math.max(0, Math.min(rowCount, first) - overscan)
    const end = Math.min(
      rowCount,
      Math.max(start, first + visibleRows + overscan)
    )
    return (
      <BodyRoot>
        {start > 0 && (
          <VirtualSpacer
            aria-hidden="true"
            data-virtual-spacer=""
            $count={start}
          >
            <td colSpan={columnCount} />
          </VirtualSpacer>
        )}
        {Array.from({ length: end - start }, (_, offset) =>
          renderRow(start + offset)
        )}
        {rowCount > end && (
          <VirtualSpacer
            aria-hidden="true"
            data-virtual-spacer=""
            $count={rowCount - end}
          >
            <td colSpan={columnCount} />
          </VirtualSpacer>
        )}
      </BodyRoot>
    )
  }

  export function Foot(props: ComponentPropsWithoutRef<'tfoot'>) {
    return <FootRoot {...props} />
  }

  export function Row({ selected, ...props }: RowProps) {
    return <RowRoot {...props} data-selected={selected || undefined} />
  }

  export function Cell({ align, numeric, pinned, tone, ...props }: CellProps) {
    return (
      <CellRoot
        {...props}
        data-align={align ?? (numeric ? 'end' : 'start')}
        data-numeric={numeric || undefined}
        data-pin={pinned}
        data-tone={tone}
      />
    )
  }

  export function SortIndicator({
    direction,
  }: {
    direction?: AriaAttributes['aria-sort']
  }) {
    const path =
      direction === 'ascending'
        ? 'M6 10V2M3.5 4.5 6 2l2.5 2.5'
        : direction === 'descending'
          ? 'M6 2v8M3.5 7.5 6 10l2.5-2.5'
          : 'M6 2v8M3.5 4.5 6 2l2.5 2.5M3.5 7.5 6 10l2.5-2.5'
    return (
      <SortIndicatorRoot
        viewBox="0 0 12 12"
        aria-hidden="true"
        focusable="false"
        data-sort-direction={direction ?? 'none'}
      >
        <path d={path} />
      </SortIndicatorRoot>
    )
  }

  export function HeaderCell({
    align,
    numeric,
    pinned,
    sort,
    onSort,
    scope = 'col',
    children,
    ...props
  }: HeaderCellProps) {
    let content: ReactNode = children
    if (onSort) {
      content = (
        <SortButton type="button" onClick={onSort}>
          <span>{children}</span>
          <SortIndicator direction={sort} />
        </SortButton>
      )
    }

    return (
      <HeaderCellRoot
        {...props}
        scope={scope}
        aria-sort={sort}
        data-align={align ?? (numeric ? 'end' : 'start')}
        data-pin={pinned}
      >
        {content}
      </HeaderCellRoot>
    )
  }
}
