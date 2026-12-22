import { styled } from '@linaria/react'

export const Root = styled.div<{ $ratio: number }>`
  --split-first: ${({ $ratio }) => `${$ratio}fr`};
  --split-second: ${({ $ratio }) => `${100 - $ratio}fr`};
  display: grid;
  flex: 1;
  min-inline-size: 0;
  min-block-size: 0;
  overflow: hidden;
  grid-template:
    minmax(0, 1fr) / minmax(0, var(--split-first)) var(--dw-space-3)
    minmax(0, var(--split-second));

  &[data-dragging='true'] {
    cursor: var(--dw-cursor-resize-horizontal);
  }

  &[data-split-axis='vertical'] {
    &[data-dragging='true'] {
      cursor: var(--dw-cursor-resize-vertical);
    }
    grid-template:
      minmax(0, var(--split-first)) var(--dw-space-3) minmax(
        0,
        var(--split-second)
      )
      / minmax(0, 1fr);
  }
`

export const Pane = styled.div`
  position: relative;
  display: flex;
  min-inline-size: 0;
  min-block-size: 0;
  overflow: hidden;
`

export const PaneContent = styled.div`
  display: flex;
  flex: 1;
  min-inline-size: 0;
  min-block-size: 0;
  overflow: hidden;

  &[data-resizing] {
    visibility: hidden;
    content-visibility: hidden;
  }

  > * {
    flex: 1;
    min-inline-size: 0;
    min-block-size: 0;
  }
`

export const ResizePlaceholder = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: var(--dw-space-3);
  padding: var(--dw-space-4);
  border: var(--dw-border-width) solid var(--dw-border);
  border-radius: var(--dw-radius-panel);
  background: var(--dw-surface);
  overflow: hidden;
  pointer-events: none;

  > span {
    animation: none;
    background: var(--dw-hover);
  }
  > span:last-child {
    flex: 1;
    min-block-size: 0;
  }
`

export const Divider = styled.div`
  position: relative;
  display: grid;
  place-items: center;
  touch-action: none;
  cursor: var(--dw-cursor-resize-horizontal);
  outline: none;

  &::after {
    content: '';
    inline-size: var(--dw-focus-width);
    block-size: 100%;
    border-radius: var(--dw-radius-control);
    background: transparent;
  }

  &[aria-orientation='horizontal'] {
    cursor: var(--dw-cursor-resize-vertical);
    &::after {
      inline-size: 100%;
      block-size: var(--dw-focus-width);
    }
  }

  &:hover::after,
  &:focus-visible::after,
  &[data-dragging='true']::after {
    background: var(--dw-focus);
  }
`
