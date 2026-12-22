import { styled } from '@linaria/react'

export const SelectWrap = styled.span`
  position: relative;
  display: grid;
  min-inline-size: 0;
  max-inline-size: 100%;
  overflow: hidden;
  border-radius: var(--dw-radius-panel);

  &::before {
    content: '';
    position: absolute;
    inset-block: var(--dw-border-width);
    inset-inline-end: var(--dw-border-width);
    inline-size: var(--dw-space-8);
    background: var(--dw-surface);
    border-radius: 0 var(--dw-radius-panel) var(--dw-radius-panel) 0;
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    inset-block: 0;
    inset-inline-end: var(--dw-space-3);
    margin-block: auto;
    inline-size: var(--dw-space-3);
    block-size: var(--dw-space-3);
    background: var(--dw-text-muted);
    mask: var(--dw-icon-chevron-down) center / contain no-repeat;
    transform: rotate(0deg);
    transition: transform var(--dw-duration-fast) var(--dw-ease-standard);
    pointer-events: none;
  }

  &:has(select:focus-visible) {
    outline: var(--dw-focus-width) solid var(--dw-focus);
    outline-offset: var(--dw-focus-offset);
  }

  &:has(select:open)::after {
    transform: rotate(180deg);
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      transition: none;
    }
  }

  @media (forced-colors: active) {
    &::after {
      display: none;
    }
  }
`

export const SelectField = styled.select`
  appearance: none;
  inline-size: 100%;
  min-inline-size: 0;
  block-size: var(--dw-control-height, var(--dw-touch-target));
  padding: 0 var(--dw-space-3);
  padding-inline-end: var(--dw-space-8);
  border: var(--dw-border-width) solid var(--dw-border);
  border-radius: var(--dw-radius-panel);
  background: var(--dw-surface);
  color: var(--dw-text);
  font: inherit;
  font-size: var(--dw-font-body);
  line-height: var(--dw-line-body);
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  cursor: pointer;

  &:hover:not(:disabled) {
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

  @supports (appearance: base-select) {
    &,
    &::picker(select) {
      appearance: base-select;
    }
    & {
      display: inline-flex;
      align-items: center;
    }
    &::picker-icon {
      display: none;
    }
    &::picker(select) {
      margin-block-start: var(--dw-space-1);
      padding: var(--dw-space-1);
      border: var(--dw-border-width) solid var(--dw-border-strong);
      border-radius: var(--dw-radius-panel);
      background: var(--dw-surface);
      color: var(--dw-text);
      box-shadow: var(--dw-shadow-modal);
      max-block-size: var(--dw-grid-scroll-height);
    }
    & option {
      min-block-size: var(--dw-toolbar-control-height);
      padding: var(--dw-space-2) var(--dw-space-3);
      gap: var(--dw-space-2);
      border-radius: var(--dw-radius-control);
      color: var(--dw-text);
      cursor: pointer;
      white-space: nowrap;
    }
    & option:checked {
      background: var(--dw-selected);
    }
    & option:hover,
    & option:focus-visible {
      background: var(--dw-hover);
    }
    & option::checkmark {
      color: var(--dw-focus);
    }
  }

  @media (forced-colors: active) {
    appearance: auto;
    padding-inline-end: var(--dw-space-3);
  }
`
