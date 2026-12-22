import { lazy, Suspense } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '@/features/auth/components/useAuth'
import { useThemePreference } from '@/shared/styles/themePreference'
import {
  Nav,
  NavBrandLink,
  NavActions,
  navLink,
  NavButton,
  ThemeToggle,
} from '@/widgets/navigation/Navigation.styles'

// The profile dialog loads Firestore only when a signed-in user needs it.
const ProfileModal = lazy(() =>
  import('@/features/auth/components/ProfileModal').then((module) => ({
    default: module.ProfileModal,
  }))
)

export function Navigation() {
  const navigate = useNavigate()
  const { user, loading, signOut } = useAuth()
  const { mode, toggle } = useThemePreference()

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  return (
    <Nav aria-label="Primary navigation">
      <NavBrandLink to="/">
        <img src="/favicon.svg" alt="" width={32} height={32} />
        Daywise Markets
      </NavBrandLink>
      <NavActions>
        {!loading &&
          (user ? (
            <>
              <Suspense fallback={null}>
                <ProfileModal />
              </Suspense>
              <NavButton type="button" onClick={handleSignOut}>
                Log out
              </NavButton>
            </>
          ) : (
            <>
              <NavLink className={navLink} to="/login">
                Login
              </NavLink>
              <NavLink className={navLink} to="/register">
                Register
              </NavLink>
            </>
          ))}
        <ThemeToggle
          type="button"
          role="switch"
          aria-checked={mode === 'dark'}
          aria-label="Dark theme"
          onClick={toggle}
        >
          <span
            data-theme-icon={mode === 'light' ? 'moon' : 'sun'}
            aria-hidden="true"
          />
        </ThemeToggle>
      </NavActions>
    </Nav>
  )
}
