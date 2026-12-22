import { useCallback, useEffect, useRef } from 'react'
import type {
  ComponentPropsWithoutRef,
  MouseEvent,
  ReactNode,
  RefObject,
} from 'react'
import { createPortal } from 'react-dom'
import {
  Overlay,
  Dialog,
  Header as HeaderRoot,
  CloseButton,
  Content as ContentRoot,
  Title as TitleRoot,
  Footer as FooterRoot,
} from './Modal.styles'

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

interface ModalBaseProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  label?: string
  labelledBy?: string
  describedBy?: string
  variant?: 'default' | 'panel'
  themeMode?: 'dark' | 'light'
  initialFocusRef?: RefObject<HTMLElement | null>
  className?: string
  showCloseButton?: boolean
  children?: ReactNode
}

export function Modal({
  open,
  onOpenChange,
  label,
  labelledBy,
  describedBy,
  variant = 'default',
  themeMode = 'dark',
  initialFocusRef,
  className,
  showCloseButton = true,
  children,
}: ModalBaseProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const closeRef = useRef(onOpenChange)

  useEffect(() => {
    closeRef.current = onOpenChange
  }, [onOpenChange])

  const handleOverlayClick = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) onOpenChange?.(false)
    },
    [onOpenChange]
  )

  // Escape closes; focus moves into the dialog on open and returns to the
  // trigger on close (WCAG 2.1 dialog pattern).
  useEffect(() => {
    if (!open) return
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    const dialog = dialogRef.current
    const initialFocus = initialFocusRef?.current
    if (initialFocus && dialog?.contains(initialFocus)) {
      initialFocus.focus()
    } else {
      dialog?.focus()
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeRef.current?.(false)
        return
      }
      if (event.key !== 'Tab') return
      const dialog = dialogRef.current
      if (!dialog) return
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      if (event.shiftKey && (active === first || active === dialog)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      previouslyFocused?.focus()
    }
  }, [open, initialFocusRef])

  if (!open) return null

  return createPortal(
    <Overlay
      data-testid="modal-overlay"
      data-modal
      data-layout={variant}
      data-daywise-theme={variant === 'panel' ? themeMode : undefined}
      onClick={handleOverlayClick}
      role="presentation"
    >
      <Dialog
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={labelledBy ? undefined : label}
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        className={className}
      >
        {showCloseButton && (
          <CloseButton
            type="button"
            aria-label="Close modal"
            onClick={() => onOpenChange?.(false)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </CloseButton>
        )}
        {children}
      </Dialog>
    </Overlay>,
    document.body
  )
}

// Keep the existing Modal.Header/Content/Footer API while using named functions.
// eslint-disable-next-line @typescript-eslint/no-namespace
export namespace Modal {
  export function Header(props: ComponentPropsWithoutRef<'div'>) {
    return <HeaderRoot {...props} data-modal-slot="header" />
  }

  export function Title(props: ComponentPropsWithoutRef<'h2'>) {
    return <TitleRoot {...props} data-modal-slot="title" />
  }

  export function Content(props: ComponentPropsWithoutRef<'div'>) {
    return <ContentRoot {...props} data-modal-slot="content" />
  }

  export function Footer(props: ComponentPropsWithoutRef<'div'>) {
    return <FooterRoot {...props} data-modal-slot="footer" />
  }
}
