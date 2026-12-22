import { styled } from '@linaria/react'

export const Input = styled.input`
  inline-size: 100%;
  min-block-size: var(--dw-control-height, var(--dw-touch-target));
  padding-inline: var(--dw-space-3);
  border: var(--dw-border-width) solid var(--dw-border-strong);
  border-radius: var(--dw-radius-panel);
  background: var(--dw-surface-inset);
  color: var(--dw-text);
  font: inherit;
  &:focus-visible {
    outline: var(--dw-focus-width) solid var(--dw-focus);
    outline-offset: var(--dw-focus-offset);
  }
`
