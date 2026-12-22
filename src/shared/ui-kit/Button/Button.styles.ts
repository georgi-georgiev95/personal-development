import { styled } from '@linaria/react'
import { theme } from '@/shared/styles/theme'

const base = `
  display: inline-flex;
  min-block-size: var(--dw-control-height, var(--dw-touch-target));
  min-inline-size: var(--dw-touch-target);
  align-items: center;
  justify-content: center;
  font-family: ${theme.font.family};
  font-size: var(--dw-font-body);
  line-height: var(--dw-line-body);
  border: var(--dw-border-width) solid transparent;
  border-radius: var(--dw-radius-panel);
  cursor: pointer;
  padding: var(--dw-control-padding-block, var(--dw-space-2)) var(--dw-space-3);
  text-decoration: none;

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

export const PrimaryButton = styled.button`
  ${base}
  background: var(--color-accent);
  color: var(--color-on-accent);
  font-weight: var(--dw-weight-semibold);
`

export const SecondaryButton = styled.button`
  ${base}
  background: var(--color-surface);
  color: var(--color-text);
  border-color: var(--color-border);
`

export const QuietButton = styled.button`
  ${base}
  background: transparent;
  color: var(--color-muted);

  &:hover {
    color: var(--color-text);
  }
`
