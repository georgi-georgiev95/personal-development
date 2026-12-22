import { styled } from '@linaria/react'
import '@/shared/styles/daywise-theme.css'

export const Root = styled.label`
  display: inline-flex;
  vertical-align: middle;
  align-items: center;
  gap: var(--dw-space-2);
  min-block-size: var(--dw-control-target);
  min-inline-size: var(--dw-control-target);
  font: var(--dw-font-body) / var(--dw-line-body) var(--dw-font-ui);
  color: var(--dw-text);
  cursor: pointer;

  &:has(input:only-child) {
    justify-content: center;
  }

  &:has(input:disabled) {
    cursor: not-allowed;
  }
`

export const Control = styled.input`
  appearance: none;
  flex: none;
  display: inline-grid;
  place-content: center;
  inline-size: var(--dw-checkbox-size);
  block-size: var(--dw-checkbox-size);
  margin: 0;
  box-sizing: border-box;
  background: var(--dw-surface-inset);
  border: var(--dw-border-width) solid var(--dw-border-strong);
  border-radius: var(--dw-radius-control);
  color: var(--dw-selected-foreground);
  cursor: inherit;

  label:hover &:not(:disabled) {
    border-color: var(--dw-focus);
  }

  &:focus-visible {
    outline: var(--dw-focus-width) solid var(--dw-focus);
    outline-offset: var(--dw-focus-offset);
  }

  &:checked,
  &:indeterminate {
    background: var(--dw-focus);
    border-color: var(--dw-focus);
  }

  &:checked::after {
    content: '';
    inline-size: var(--dw-checkbox-mark-width);
    block-size: var(--dw-checkbox-mark-height);
    border: solid currentColor;
    border-width: 0 var(--dw-checkbox-mark-stroke)
      var(--dw-checkbox-mark-stroke) 0;
    transform: translateY(-1px) rotate(45deg);
  }

  &:indeterminate::after {
    content: '';
    inline-size: var(--dw-checkbox-mark-height);
    block-size: var(--dw-checkbox-mark-stroke);
    background: currentColor;
    border: 0;
    transform: none;
  }

  &:disabled {
    opacity: var(--dw-disabled-opacity);
  }

  @media (forced-colors: active) {
    appearance: auto;
  }
`
