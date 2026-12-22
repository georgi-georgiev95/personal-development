import { styled } from '@linaria/react'
import { theme } from '@/shared/styles/theme'

export const SpinnerContainer = styled.div`
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  background: ${theme.colors.background};
`
