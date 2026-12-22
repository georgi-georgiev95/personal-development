import { styled } from '@linaria/react'

export const Root = styled.svg`
  display: block;
  inline-size: 100%;
  block-size: var(--dw-chart-height);
  overflow: visible;

  line {
    stroke: var(--dw-border);
    stroke-width: var(--dw-border-width);
  }

  polyline {
    fill: none;
    stroke: var(--dw-focus);
    stroke-width: var(--dw-focus-width);
    stroke-linejoin: round;
    stroke-linecap: round;
    vector-effect: non-scaling-stroke;
  }
`
