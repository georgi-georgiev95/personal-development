import { styled } from '@linaria/react'
import { theme } from '@/shared/styles/theme'
import '@/shared/styles/daywise-theme.css'

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: ${theme.colors.overlay};
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: ${theme.zIndex.overlay};
  animation: fadeIn ${theme.transition.normal};

  &[data-layout='panel'] {
    box-sizing: border-box;
    background: var(--dw-scrim);
    padding: var(--dw-space-4);
    z-index: var(--dw-modal-z);
    animation-duration: var(--dw-duration-fast);
    animation-timing-function: var(--dw-ease-standard);
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`

export const Dialog = styled.div`
  position: relative;
  max-block-size: calc(100dvh - var(--dw-space-6));
  overflow-y: auto;
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.boxShadow.md};
  padding: ${theme.spacing.lg};
  width: 100%;
  max-width: 400px;
  color: ${theme.colors.textInverse};

  @media (max-width: ${theme.breakpoint.mobile}) {
    margin: ${theme.spacing.md};
    padding: ${theme.spacing.md};
  }

  [data-layout='panel'] & {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    max-inline-size: var(--dw-modal-width);
    max-block-size: calc(100dvh - 2 * var(--dw-space-4));
    overflow: hidden;
    margin: 0;
    padding: 0;
    border: var(--dw-border-width) solid var(--dw-border);
    border-radius: var(--dw-radius-panel);
    background: var(--dw-surface);
    color: var(--dw-text);
    box-shadow: var(--dw-shadow-modal);
    font: var(--dw-font-body) / var(--dw-line-body) var(--dw-font-ui);
  }

  &.profile-modal-dialog {
    max-width: 420px;
    padding: 32px;
    border-radius: ${theme.borderRadius.xl};
    border-color: ${theme.colors.border};
    box-shadow: ${theme.boxShadow.card};

    &::before,
    &::after {
      content: '';
      position: absolute;
      width: 16px;
      height: 16px;
    }

    &::before {
      top: 18px;
      left: 18px;
      border-top: 1px solid ${theme.colors.primary};
      border-left: 1px solid ${theme.colors.primary};
    }

    &::after {
      bottom: 18px;
      right: 18px;
      border-bottom: 1px solid ${theme.colors.primary};
      border-right: 1px solid ${theme.colors.primary};
    }
  }
`

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${theme.spacing.md};

  [data-layout='panel'] & {
    display: block;
    margin: 0;
    padding: var(--dw-space-5) var(--dw-space-6);
    padding-inline-end: calc(var(--dw-control-target) + var(--dw-space-8));
    border-block-end: var(--dw-border-width) solid var(--dw-border);
  }
`

export const Title = styled.h2`
  margin: 0;
  font-size: ${theme.fontSizes.lg};
  color: ${theme.colors.textInverse};

  [data-layout='panel'] & {
    color: var(--dw-text);
    font-size: var(--dw-font-title);
    line-height: var(--dw-line-title);
    font-weight: var(--dw-weight-semibold);
  }
`

export const CloseButton = styled.button`
  position: absolute;
  top: ${theme.spacing.sm};
  right: ${theme.spacing.sm};
  background: none;
  border: none;
  color: ${theme.colors.muted};
  cursor: pointer;
  padding: ${theme.spacing.xs};
  border-radius: ${theme.borderRadius.sm};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: color ${theme.transition.fast};

  &:hover {
    color: ${theme.colors.textInverse};
  }

  [data-layout='panel'] & {
    inset-block-start: var(--dw-space-4);
    inset-inline-end: var(--dw-space-5);
    inline-size: var(--dw-control-target);
    block-size: var(--dw-control-target);
    padding: 0;
    border-radius: var(--dw-radius-panel);
    color: var(--dw-text-muted);
    transition: background-color var(--dw-duration-fast) var(--dw-ease-standard);

    &:hover {
      background: var(--dw-hover);
      color: var(--dw-text);
    }

    &:focus-visible {
      outline: var(--dw-focus-width) solid var(--dw-focus);
      outline-offset: var(--dw-focus-offset);
    }
  }
`

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};

  [data-layout='panel'] & {
    min-block-size: 0;
    overflow: auto;
    gap: var(--dw-space-3);
    padding: var(--dw-space-4) var(--dw-space-6);
  }
`

export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.lg};

  [data-layout='panel'] & {
    justify-content: space-between;
    flex-wrap: wrap;
    margin: 0;
    padding: var(--dw-space-3) var(--dw-space-6);
    gap: var(--dw-space-2);
    border-block-start: var(--dw-border-width) solid var(--dw-border);
    color: var(--dw-text-muted);
  }
`
