import { styled } from '@linaria/react'

export const Root = styled.div`
  position: relative;
  display: inline-flex;
  flex: none;
  min-inline-size: 0;
`
export const Trigger = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--dw-space-2);
  min-block-size: var(--dw-control-height);
  padding: var(--dw-control-padding-block) var(--dw-space-3);
  border: var(--dw-border-width) solid var(--dw-border);
  border-radius: var(--dw-radius-panel);
  background: var(--dw-surface);
  color: var(--dw-text);
  font: inherit;
  font-size: var(--dw-font-body);
  cursor: pointer;
  &[data-primary='true'] {
    background: var(--dw-focus);
    color: var(--dw-selected-foreground);
    border-color: var(--dw-focus);
    font-weight: var(--dw-weight-semibold);
  }
  &[data-icon-only='true'] {
    background: transparent;
    border-color: transparent;
    color: var(--dw-text-muted);
    inline-size: var(--dw-control-height);
    padding: 0;
  }
  &:hover:not(:disabled),
  &[aria-expanded='true'] {
    border-color: var(--dw-focus);
  }
  &:focus-visible {
    outline: var(--dw-focus-width) solid var(--dw-focus);
    outline-offset: var(--dw-focus-offset);
  }
  &:disabled {
    opacity: var(--dw-disabled-opacity);
    cursor: not-allowed;
  }
  svg {
    inline-size: var(--dw-icon-size);
    block-size: var(--dw-icon-size);
  }
  &[aria-expanded='true'] > [data-caret] {
    transform: rotate(180deg);
  }
`
export const Caret = styled.span`
  display: block;
  flex: none;
  inline-size: var(--dw-space-3);
  block-size: var(--dw-space-3);
  background: currentColor;
  mask: var(--dw-icon-chevron-down) center / contain no-repeat;
  transition: transform var(--dw-duration-fast) var(--dw-ease-standard);
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`
export const Menu = styled.div<{ $left: number; $top: number }>`
  position: absolute;
  inset-block-start: calc(100% + var(--dw-space-1));
  inset-inline-end: 0;
  z-index: var(--dw-table-z-pinned-header);
  min-inline-size: max(100%, var(--dw-menu-min-width));
  padding: var(--dw-space-1);
  display: grid;
  background: var(--dw-surface);
  border: var(--dw-border-width) solid var(--dw-border-strong);
  border-radius: var(--dw-radius-panel);
  box-shadow: var(--dw-shadow-modal);
  &[data-align='start'] {
    inset-inline-start: 0;
    inset-inline-end: auto;
  }
  &[popover] {
    position: fixed;
    inset: auto;
    margin: 0;
    left: ${({ $left }) => `${$left}px`};
    top: ${({ $top }) => `${$top}px`};
    min-inline-size: var(--dw-menu-min-width);
    max-inline-size: calc(100vw - var(--dw-space-2));
    max-block-size: calc(100dvh - var(--dw-space-2));
    overflow: auto;
  }
  &[popover]:not(:popover-open) {
    display: none;
  }
`
export const Item = styled.button`
  display: block;
  min-block-size: var(--dw-control-height);
  padding: var(--dw-space-2) var(--dw-space-3);
  border: 0;
  border-radius: var(--dw-radius-control);
  background: transparent;
  color: var(--dw-text);
  font: inherit;
  font-size: var(--dw-font-body);
  text-align: start;
  white-space: nowrap;
  cursor: pointer;
  &[data-destructive='true'] {
    color: var(--dw-negative);
  }
  &:hover:not(:disabled),
  &:focus-visible {
    background: var(--dw-hover);
    outline: none;
  }
  &:disabled {
    opacity: var(--dw-disabled-opacity);
    cursor: not-allowed;
  }
`
