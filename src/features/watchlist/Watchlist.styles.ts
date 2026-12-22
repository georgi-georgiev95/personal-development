import { styled } from '@linaria/react'

export const Workspace = styled.div`
  flex: 1;
  min-block-size: 0;
  min-inline-size: 0;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 93% 5%, var(--dw-canvas-glow), transparent 48%),
    radial-gradient(
      ellipse at 3% 96%,
      var(--dw-canvas-accent),
      transparent 48%
    ),
    var(--dw-canvas);
  color: var(--dw-text);
  font: var(--dw-font-body) / var(--dw-line-body) var(--dw-font-ui);
`

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  block-size: 100%;
  min-block-size: 0;
  max-inline-size: var(--dw-layout-max);
  margin-inline: auto;
  padding: var(--dw-space-4) clamp(var(--dw-space-4), 4vw, var(--dw-space-12));
  > :not([data-workspace-grid]) {
    flex-shrink: 0;
  }

  @media (max-width: 760px) {
    padding: var(--dw-space-2);
  }

  @media (max-height: 640px) {
    > p {
      display: none;
    }
  }
`

export const Eyebrow = styled.p`
  font-size: var(--dw-font-caption);
  font-weight: var(--dw-weight-semibold);
  color: var(--dw-focus);
  text-transform: uppercase;
  letter-spacing: 0.03em;
`

export const Subheading = styled.h2`
  font-size: var(--dw-font-title);
  line-height: var(--dw-line-title);
  font-weight: var(--dw-weight-semibold);
`

export const Muted = styled.p`
  color: var(--dw-text-muted);
  font-size: var(--dw-font-caption);
  line-height: var(--dw-line-body);
`

export const Grid = styled.div`
  position: relative;
  display: flex;
  flex: 1;
  min-block-size: 0;
  min-inline-size: 0;
`

export const Side = styled.aside`
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  min-block-size: 0;
  overflow: hidden;
`

export const PriceLine = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--dw-space-3);
  margin-block: var(--dw-space-2) var(--dw-space-5);
`

export const Price = styled.span`
  font-size: var(--dw-font-price);
  font-weight: var(--dw-weight-semibold);
  font-variant-numeric: tabular-nums;
`

export const Change = styled.span`
  font: inherit;
  color: var(--dw-text-muted);
  &[data-tone='positive'] {
    color: var(--dw-positive);
  }
  &[data-tone='negative'] {
    color: var(--dw-negative);
  }
`

export const LookupGrid = styled.div`
  max-block-size: var(--dw-grid-scroll-height);
  th:first-child {
    inline-size: var(--dw-table-pin-first);
  }
  th:nth-child(3) {
    inline-size: var(--dw-table-pin-first);
  }
  th:last-child {
    inline-size: 22%;
  }
  td:nth-child(2) {
    white-space: normal;
  }
`

export const ChartLabels = styled.div`
  display: flex;
  justify-content: space-between;
  color: var(--dw-text-muted);
  font-size: var(--dw-font-caption);
  margin-block: var(--dw-space-1) var(--dw-space-3);
`

export const Drawer = styled.div`
  position: absolute;
  inset-block-start: 0;
  inset-inline-end: 0;
  inline-size: min(100%, 440px);
  z-index: var(--dw-table-z-pinned-header);
  box-shadow: var(--dw-shadow-modal);
  max-block-size: 100%;
  overflow: hidden;
  @media (max-width: 760px), (max-height: 620px) {
    inline-size: 100%;
  }
`

export const LookupFilters = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--dw-space-2);
  > :last-child {
    margin-inline-start: auto;
  }
`

export const WorkspaceHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--dw-space-2);
  margin-block-end: var(--dw-space-4);
  @media (max-width: 760px) {
    flex-direction: column;
    align-items: stretch;
  }
`
export const WorkspaceTabs = styled.div`
  flex: 1;
  min-inline-size: 0;
  > button {
    white-space: nowrap;
  }
`

export const WorkspaceTab = styled.div`
  display: flex;
  flex: none;
  align-items: center;
  gap: var(--dw-space-1);
  > button {
    white-space: nowrap;
    max-inline-size: 15rem;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`
