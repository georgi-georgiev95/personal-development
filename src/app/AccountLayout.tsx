import { Outlet } from 'react-router-dom'
import { AppContent } from '@/app/App.styles'
import { AuthProvider } from '@/features/auth/components/AuthProvider'
import { Navigation } from '@/widgets/navigation'

export default function AccountLayout() {
  return (
    <AuthProvider>
      <Navigation />
      <AppContent id="main-content">
        <Outlet />
      </AppContent>
    </AuthProvider>
  )
}
