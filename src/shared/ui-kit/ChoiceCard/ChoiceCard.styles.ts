import { styled } from '@linaria/react'

export const Card = styled.button`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--dw-space-1) var(--dw-space-2);
  width: 100%;
  min-block-size: var(--dw-touch-target);
  min-inline-size: 0;
  padding: var(--dw-space-4);
  border: var(--dw-border-width) solid var(--color-border);
  border-radius: var(--dw-radius-panel);
  background: var(--color-surface);
  color: var(--color-text);
  text-align: start;
  line-height: var(--dw-line-body);
  cursor: pointer;

  &[data-compact] {
    padding: var(--dw-space-3);
    border-radius: var(--dw-radius-panel);
  }

  &:hover:not(:disabled) {
    border-color: var(--color-focus);
  }

  &:focus-visible {
    outline: var(--dw-focus-width) solid var(--color-focus);
    outline-offset: var(--dw-focus-width);
  }

  &:disabled {
    color: var(--color-muted);
    cursor: not-allowed;
  }
`

export const Label = styled.span`
  align-self: center;
  overflow-wrap: anywhere;
  font-size: var(--dw-font-card);
  font-weight: var(--dw-weight-semibold);

  [data-compact] > & {
    font-size: var(--dw-font-body);
  }
`

export const Caption = styled.span`
  grid-column: 1;
  color: var(--color-muted);
  font-size: var(--dw-font-body);
`

export const Chevron = styled.span`
  grid-column: 2;
  grid-row: 1 / span 2;
  color: var(--color-focus);
  font-size: var(--dw-icon-size);
`
