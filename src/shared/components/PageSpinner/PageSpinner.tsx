import { Spinner } from '@/shared/ui-kit/Spinner'
import { SpinnerContainer } from './PageSpinner.styles'

export function PageSpinner() {
  return (
    <SpinnerContainer>
      <Spinner size="large" label="Loading page" />
    </SpinnerContainer>
  )
}
