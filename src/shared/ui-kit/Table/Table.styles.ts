import { styled } from '@linaria/react'
import '@/shared/styles/daywise-theme.css'

const cellLayout = `
  box-sizing: border-box;
  min-block-size: var(--dw-table-row-height);
  block-size: var(--dw-table-row-height);
  padding: var(--dw-space-1) var(--dw-space-3);
  border-block-end: var(--dw-border-width) solid var(--dw-border);
  border-inline-end: var(--dw-border-width) solid var(--dw-border);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: start;
  vertical-align: middle;

  &[data-align='center'] {
    text-align: center;
  }

  &[data-align='end'] {
    text-align: end;
  }

  &[data-pin='first'] {
    inline-size: var(--dw-table-pin-first);
    inset-inline-start: 0;
  }

  &[data-pin='second'] {
    inline-size: var(--dw-table-pin-second);
    inset-inline-start: var(--dw-table-pin-first);
    border-inline-end-color: var(--dw-border-strong);
  }
`

export const ScrollRoot = styled.div<{
  $rowHeight?: number
  $headerHeight?: number
  $columnWidth?: number
  $tableWidth?: number
}>`
  --fit-row-height: ${({ $rowHeight }) =>
    $rowHeight ? `${$rowHeight}px` : 'var(--dw-table-row-height)'};
  --fit-header-height: ${({ $headerHeight }) =>
    $headerHeight
      ? `${$headerHeight}px`
      : 'calc(var(--dw-control-target) + 2 * var(--dw-space-1) + var(--dw-border-width))'};
  --fit-column-width: ${({ $columnWidth }) =>
    $columnWidth ? `${$columnWidth}px` : 'var(--dw-table-column-width)'};
  --fit-table-width: ${({ $tableWidth }) =>
    $tableWidth ? `${$tableWidth}px` : 'var(--dw-table-wide-min)'};
  max-inline-size: 100%;
  max-block-size: inherit;
  overflow: auto;
  isolation: isolate;
  border: var(--dw-border-width) solid var(--dw-border);
  border-radius: var(--dw-radius-panel);
  background: var(--dw-surface);
  color: var(--dw-text);

  &:focus-visible {
    outline: var(--dw-focus-width) solid var(--dw-focus);
    outline-offset: var(--dw-focus-offset);
  }

  &[data-whole-cells] {
    @media (pointer: coarse) {
      scroll-snap-type: both mandatory;
    }
    scroll-padding-block-start: var(--fit-header-height);

    table[data-layout='compact'] {
      inline-size: 100%;
      min-inline-size: 0;
    }
    table[data-layout='wide'] {
      inline-size: var(--fit-table-width);
      min-inline-size: var(--fit-table-width);
      th:not([data-pin]) {
        inline-size: var(--fit-column-width);
      }
    }
    tbody td {
      block-size: var(--fit-row-height);
      min-block-size: var(--fit-row-height);
    }
    tbody tr[data-virtual-spacer] {
      scroll-snap-align: none;
      > td {
        block-size: calc(var(--virtual-row-count) * var(--fit-row-height));
        min-block-size: 0;
        padding: 0;
        border: 0;
        background: transparent;
      }
    }

    &:has(th[data-pin='first']) {
      scroll-padding-inline-start: var(--dw-table-pin-first);
    }
    &:has(th[data-pin='second']) {
      scroll-padding-inline-start: calc(
        var(--dw-table-pin-first) + var(--dw-table-pin-second)
      );
    }

    tbody tr {
      scroll-snap-align: start none;
    }
    thead th:not([data-pin]) {
      scroll-snap-align: none start;
    }
  }
`

export const TableRoot = styled.table`
  inline-size: 100%;
  min-inline-size: var(--dw-table-base-min);
  table-layout: fixed;
  border-collapse: separate;
  border-spacing: 0;
  color: var(--dw-text);
  font: var(--dw-font-body) / var(--dw-line-body) var(--dw-font-ui);

  &[data-layout='wide'] {
    min-inline-size: var(--dw-table-wide-min);
  }
`

export const CaptionRoot = styled.caption`
  padding: var(--dw-space-3);
  text-align: start;
  color: var(--dw-text-muted);
`

export const HeadRoot = styled.thead``
export const BodyRoot = styled.tbody``
export const FootRoot = styled.tfoot``

export const RowRoot = styled.tr`
  --dw-row-surface: var(--dw-surface);

  &:hover {
    --dw-row-surface: var(--dw-hover);
  }

  &[data-selected='true'] {
    --dw-row-surface: var(--dw-selected);
  }
`

export const CellRoot = styled.td`
  ${cellLayout}
  background: var(--dw-row-surface, var(--dw-surface));

  &[data-tone='positive'] {
    color: var(--dw-positive);
  }

  &[data-tone='negative'] {
    color: var(--dw-negative);
  }

  &[data-numeric='true'] {
    font-family: var(--dw-font-numeric);
    font-variant-numeric: tabular-nums lining-nums;
  }

  &[data-pin] {
    position: sticky;
    z-index: var(--dw-table-z-pinned);
  }
`

export const HeaderCellRoot = styled.th`
  ${cellLayout}
  position: sticky;
  inset-block-start: 0;
  z-index: var(--dw-table-z-header);
  background: var(--dw-surface-header);
  color: var(--dw-text-muted);
  font-size: var(--dw-font-caption);
  font-weight: var(--dw-weight-semibold);

  &[data-pin] {
    z-index: var(--dw-table-z-pinned-header);
  }

  &[aria-sort='ascending'],
  &[aria-sort='descending'] {
    color: var(--dw-focus);
  }
`

export const SortButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: var(--dw-space-1);
  max-inline-size: 100%;
  min-block-size: var(--dw-control-target);
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: inherit;
  cursor: pointer;

  &:focus-visible {
    outline: var(--dw-focus-width) solid var(--dw-focus);
    outline-offset: calc(-1 * var(--dw-focus-width));
  }
`

export const SortIndicatorRoot = styled.svg`
  display: block;
  flex: none;
  inline-size: var(--dw-space-3);
  block-size: var(--dw-space-3);
  color: inherit;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.3;
  stroke-linecap: round;
  stroke-linejoin: round;
`

export const VirtualSpacer = styled.tr<{ $count: number }>`
  --virtual-row-count: ${({ $count }) => $count};
`

export const Viewport = styled.div`
  position: relative;
  flex: 1;
  min-block-size: 0;
  > [role='region'] {
    block-size: 100%;
    max-block-size: 100%;
  }
`

export const EmptyOverlay = styled.div`
  position: absolute;
  inset-inline: var(--dw-border-width);
  inset-block-start: calc(
    var(--dw-control-target) + 2 * var(--dw-space-1) + var(--dw-border-width)
  );
  inset-block-end: 0;
  display: grid;
  place-items: center;
  pointer-events: none;
  > div {
    pointer-events: auto;
  }
`

export const SortLabel = styled.span`
  display: inline-flex;
  align-items: center;
  gap: var(--dw-space-1);
`

export const CellButton = styled.button`
  display: block;
  max-inline-size: 100%;
  justify-self: start;
  text-align: start;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--dw-text);
  font: inherit;
  font-weight: var(--dw-weight-semibold);
  cursor: pointer;

  &:hover {
    color: var(--dw-focus);
  }
  &:focus-visible {
    outline: var(--dw-focus-width) solid var(--dw-focus);
    outline-offset: var(--dw-focus-offset);
  }
`
