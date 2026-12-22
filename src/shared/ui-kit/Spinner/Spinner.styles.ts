import { styled } from '@linaria/react'

export const Root = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  vertical-align: middle;
  color: var(--dw-focus);

  &[data-placement='centered'] {
    display: flex;
    flex: 1;
    min-block-size: var(--dw-touch-target);
    inline-size: 100%;
  }
`

export const Ring = styled.span`
  display: block;
  flex: none;
  inline-size: var(--dw-icon-size);
  block-size: var(--dw-icon-size);
  border: var(--dw-focus-width) solid var(--dw-border-strong);
  border-block-start-color: currentColor;
  border-radius: 50%;
  animation: ui-kit-spin var(--dw-duration-spin) linear infinite;

  &[data-size='small'] {
    inline-size: var(--dw-space-4);
    block-size: var(--dw-space-4);
  }
  &[data-size='large'] {
    inline-size: var(--dw-control-target);
    block-size: var(--dw-control-target);
  }

  @keyframes ui-kit-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

export const Widget = styled.div`
  display: flex;
  block-size: var(--dw-grid-scroll-height);
  > section {
    display: flex;
    flex: 1;
  }
`
