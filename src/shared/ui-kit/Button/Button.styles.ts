import { styled } from '@linaria/react'
import { theme } from '@/shared/styles/theme'

const base = `
  display: inline-flex;
  min-block-size: var(--workout-size-target);
  min-inline-size: var(--workout-size-target);
  align-items: center;
  justify-content: center;
  font-family: ${theme.font.family};
  font-size: var(--workout-font-small);
  line-height: var(--workout-font-leading);
  border: var(--workout-size-hairline) solid transparent;
  border-radius: var(--workout-radius-control);
  cursor: pointer;
  padding: var(--workout-space-sm) var(--workout-space-md);
  text-decoration: none;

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

export const PrimaryButton = styled.button`
  ${base}
  background: var(--color-accent);
  color: var(--color-on-accent);
  font-weight: var(--workout-font-bold);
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
