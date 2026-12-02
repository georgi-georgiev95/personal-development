import { styled } from '@linaria/react'

export const Card = styled.button`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--workout-space-xs) var(--workout-space-sm);
  width: 100%;
  min-block-size: var(--workout-size-target);
  min-inline-size: 0;
  padding: var(--workout-space-lg);
  border: var(--workout-size-hairline) solid var(--color-border);
  border-radius: var(--workout-radius-panel);
  background: var(--color-surface);
  color: var(--color-text);
  text-align: start;
  line-height: var(--workout-font-leading);
  cursor: pointer;

  &[data-compact] {
    padding: var(--workout-space-md);
    border-radius: var(--workout-radius-control);
  }

  &:hover:not(:disabled) {
    border-color: var(--color-focus);
  }

  &:focus-visible {
    outline: var(--workout-size-outline) solid var(--color-focus);
    outline-offset: var(--workout-size-outline);
  }

  &:disabled {
    color: var(--color-muted);
    cursor: not-allowed;
  }
`

export const Label = styled.span`
  align-self: center;
  overflow-wrap: anywhere;
  font-size: var(--workout-font-card);
  font-weight: var(--workout-font-bold);

  [data-compact] > & {
    font-size: var(--workout-font-body);
  }
`

export const Caption = styled.span`
  grid-column: 1;
  color: var(--color-muted);
  font-size: var(--workout-font-small);
`

export const Chevron = styled.span`
  grid-column: 2;
  grid-row: 1 / span 2;
  color: var(--color-focus);
  font-size: var(--workout-size-icon);
`
