import { css } from '@linaria/core'
import { styled } from '@linaria/react'
import { Link } from 'react-router-dom'
import { theme } from '@/shared/styles/theme'

export const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
  gap: 0 ${theme.spacing.md};
  min-height: 64px;
  padding-block: var(--dw-space-2);
  padding-inline: calc(
    max(0px, (100% - var(--dw-layout-max)) / 2) +
      clamp(var(--dw-space-4), 4vw, var(--dw-space-12))
  );
  background: var(--dw-surface);
  border-bottom: var(--dw-border-width) solid var(--dw-border);
  z-index: ${theme.zIndex.nav};

  @media (max-width: 760px) {
    padding-inline: var(--dw-space-2);
  }
`

export const NavBrandLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: ${theme.colors.heroText};
  font-weight: 600;
  text-decoration: none;
  gap: var(--dw-space-2);
  font-size: var(--dw-font-card);

  > img {
    display: block;
    flex: none;
    inline-size: var(--dw-control-target);
    block-size: var(--dw-control-target);
  }
`

export const NavActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--dw-space-2);
  color: var(--dw-text-muted);
  font-size: var(--dw-font-body);
`

const navControl = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-block-size: var(--dw-touch-target);
  border: var(--dw-border-width) solid transparent;
  border-radius: var(--dw-radius-panel);
  background: transparent;
  color: var(--dw-text);
  font: inherit;
  font-weight: var(--dw-weight-medium);
  text-decoration: none;
  padding-inline: var(--dw-space-3);
  cursor: pointer;

  &:hover {
    background: var(--dw-hover);
  }
  &:focus-visible {
    outline: var(--dw-focus-width) solid var(--dw-focus);
    outline-offset: var(--dw-focus-offset);
  }
`

export const navLink = css`
  ${navControl}
  position: relative;
  color: var(--dw-text-muted);

  &:hover {
    background: transparent;
    color: var(--dw-text);
  }

  &[aria-current='page'] {
    color: var(--dw-focus);

    &::after {
      content: '';
      position: absolute;
      inset-inline: var(--dw-space-3);
      inset-block-end: 0;
      block-size: var(--dw-focus-width);
      background: currentColor;
    }
  }
`

export const NavButton = styled.button`
  ${navControl}
`

export const ThemeToggle = styled.button`
  ${navControl}
  flex-shrink: 0;
  inline-size: var(--dw-touch-target);
  block-size: var(--dw-touch-target);
  padding: 0;
  color: var(--dw-text-muted);

  &:hover {
    color: var(--dw-text);
  }
`
