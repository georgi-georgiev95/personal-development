import { Ring, Root } from './Spinner.styles'

interface SpinnerProps {
  size?: 'small' | 'medium' | 'large'
  placement?: 'inline' | 'centered'
  label?: string
}

export function Spinner({
  size = 'medium',
  placement = 'inline',
  label = 'Loading',
}: SpinnerProps) {
  return (
    <Root role="status" aria-label={label} data-placement={placement}>
      <Ring data-size={size} aria-hidden="true" />
    </Root>
  )
}
