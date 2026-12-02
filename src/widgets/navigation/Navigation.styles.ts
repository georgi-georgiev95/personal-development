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
  padding: 8px clamp(16px, 5vw, 72px);
  background: ${theme.colors.background};
  z-index: ${theme.zIndex.nav};
`

export const NavBrandLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: ${theme.colors.heroText};
  font-weight: 600;
  text-decoration: none;
`

export const NavActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${theme.spacing.sm};
`

export const navLink = css`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: ${theme.colors.textSecondary};
  font-size: ${theme.fontSizes.sm};

  &[aria-current='page'] {
    color: ${theme.colors.text};
    font-weight: 600;
  }
`

export const NavButton = styled.button`
  min-height: 44px;
  padding: 0;
  border: 0;
  background: none;
  color: ${theme.colors.text};
  font: inherit;
  font-size: ${theme.fontSizes.sm};
  cursor: pointer;
`

export const ThemeToggle = styled.button`
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 1px solid ${theme.colors.border};
  border-radius: 8px;
  background: ${theme.colors.surface};
  color: ${theme.colors.text};
  cursor: pointer;

  span::before {
    content: '☀';
    font-size: 23px;
    line-height: 1;
  }

  &[aria-checked='true'] span::before {
    content: '☾';
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 3px;
  }
`
