import { BrowserRouter as Router } from 'react-router-dom'
import { AppRoot, SkipLink } from '@/app/App.styles'
import { AppRoutes } from '@/app/routes'

export function App() {
  return (
    <Router>
      <AppRoot>
        <SkipLink href="#main-content">Skip to main content</SkipLink>
        <AppRoutes />
      </AppRoot>
    </Router>
  )
}

export default App
