import { styled } from '@linaria/react'

export const Root = styled.label`
  display: flex;
  align-items: center;
  min-inline-size: 0;
  min-block-size: var(--dw-control-height, var(--dw-touch-target));
  gap: var(--dw-space-2);
  padding-inline: var(--dw-space-3);
  border: var(--dw-border-width) solid var(--dw-border-strong);
  border-radius: var(--dw-radius-panel);
  background: var(--dw-surface-inset);
  color: var(--dw-text-muted);

  &:focus-within {
    outline: var(--dw-focus-width) solid var(--dw-focus);
    outline-offset: var(--dw-focus-offset);
  }

  svg {
    flex: none;
    inline-size: var(--dw-icon-size);
    block-size: var(--dw-icon-size);
  }
`

export const Input = styled.input`
  min-inline-size: 0;
  inline-size: 100%;
  min-block-size: calc(
    var(--dw-control-height, var(--dw-touch-target)) - 2 *
      var(--dw-border-width)
  );
  color: var(--dw-text);
  background: transparent;
  border: 0;
  font: inherit;
  outline: none;

  &::placeholder {
    color: var(--dw-text-muted);
  }
`
