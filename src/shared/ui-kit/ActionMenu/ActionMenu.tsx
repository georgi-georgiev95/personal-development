import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react'
import { Caret, Item, Menu, Root, Trigger } from './ActionMenu.styles'

export interface ActionMenuItem {
  id: string
  label: string
  onSelect: () => void
  disabled?: boolean
  destructive?: boolean
}
interface ActionMenuProps {
  label: string
  items: readonly ActionMenuItem[]
  iconOnly?: boolean
  primary?: boolean
  disabled?: boolean
  align?: 'start' | 'end'
}

export function ActionMenu({
  label,
  items,
  iconOnly = false,
  primary = false,
  disabled = false,
  align = 'end',
}: ActionMenuProps) {
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState({ left: 0, top: 0 })
  const popover = typeof HTMLElement.prototype.showPopover === 'function'
  const id = useId(),
    root = useRef<HTMLDivElement>(null),
    trigger = useRef<HTMLButtonElement>(null),
    menu = useRef<HTMLDivElement>(null)
  const focusItems = () =>
    Array.from(
      menu.current?.querySelectorAll<HTMLButtonElement>(
        'button:not(:disabled)'
      ) ?? []
    )
  function close(restoreFocus = false) {
    setOpen(false)
    if (restoreFocus) trigger.current?.focus()
  }
  useLayoutEffect(() => {
    if (!open) return
    if (popover && menu.current && trigger.current) {
      const current = menu.current
      current.showPopover()
      const triggerBounds = trigger.current.getBoundingClientRect()
      const bounds = current.getBoundingClientRect()
      const left =
        align === 'start'
          ? triggerBounds.left
          : triggerBounds.right - bounds.width
      const top =
        triggerBounds.bottom + 4 + bounds.height <= window.innerHeight
          ? triggerBounds.bottom + 4
          : triggerBounds.top - bounds.height - 4
      setPosition({
        left: Math.max(4, Math.min(left, window.innerWidth - bounds.width - 4)),
        top: Math.max(4, top),
      })
    }
    menu.current
      ?.querySelector<HTMLButtonElement>('button:not(:disabled)')
      ?.focus()
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    function resize() {
      setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    window.addEventListener('resize', resize)
    return () => {
      document.removeEventListener('pointerdown', outside)
      window.removeEventListener('resize', resize)
    }
  }, [open, align, popover])
  function keys(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      event.preventDefault()
      close(true)
      return
    }
    if (event.key === 'Tab') {
      close(true)
      return
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const nodes = focusItems()
    if (!nodes.length) return
    const index = nodes.findIndex((node) => node === document.activeElement)
    const next =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? nodes.length - 1
          : (index + (event.key === 'ArrowDown' ? 1 : -1) + nodes.length) %
            nodes.length
    nodes[next]?.focus()
  }
  return (
    <Root
      ref={root}
      onBlur={(event) => {
        if (
          open &&
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          close()
      }}
    >
      <Trigger
        ref={trigger}
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        data-primary={primary}
        data-icon-only={iconOnly}
        disabled={disabled}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            setOpen(true)
          } else if (event.key === 'Escape') close(true)
        }}
      >
        {iconOnly ? (
          <svg viewBox="0 0 18 18" aria-hidden="true">
            <circle cx="4" cy="9" r="1.3" fill="currentColor" />
            <circle cx="9" cy="9" r="1.3" fill="currentColor" />
            <circle cx="14" cy="9" r="1.3" fill="currentColor" />
          </svg>
        ) : (
          <>
            {label}
            <Caret data-caret="" aria-hidden="true" />
          </>
        )}
      </Trigger>
      {open && (
        <Menu
          ref={menu}
          role="menu"
          aria-label={label}
          id={id}
          data-align={align}
          popover={popover ? 'manual' : undefined}
          $left={position.left}
          $top={position.top}
          onKeyDown={keys}
        >
          {items.map((item) => (
            <Item
              key={item.id}
              role="menuitem"
              type="button"
              tabIndex={-1}
              disabled={item.disabled}
              data-destructive={item.destructive}
              onClick={() => {
                close(true)
                item.onSelect()
              }}
            >
              {item.label}
            </Item>
          ))}
        </Menu>
      )}
    </Root>
  )
}
