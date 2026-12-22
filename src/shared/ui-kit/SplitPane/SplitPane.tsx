import {
  createContext,
  useContext,
  useRef,
  useState,
  type ReactNode,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import { Skeleton } from '@/shared/ui-kit/Skeleton'
import {
  Divider,
  Pane,
  PaneContent,
  ResizePlaceholder,
  Root,
} from './SplitPane.styles'

const ResizePreviewContext = createContext(false)

interface SplitPaneProps {
  first: ReactNode
  second: ReactNode
  label: string
  axis?: 'horizontal' | 'vertical'
  initialRatio?: number
  resetRatio?: number
  minRatio?: number
  maxRatio?: number
  placeholderOnResize?: boolean
  nestedPanes?: readonly ('first' | 'second')[]
  onResizeEnd?: (ratio: number) => void
}

export function SplitPane({
  first,
  second,
  label,
  axis = 'horizontal',
  initialRatio = 50,
  resetRatio = initialRatio,
  minRatio = 25,
  maxRatio = 75,
  placeholderOnResize = true,
  nestedPanes = [],
  onResizeEnd,
}: SplitPaneProps) {
  const clamp = (value: number) =>
    Math.round(Math.min(maxRatio, Math.max(minRatio, value)))
  const [ratio, setRatio] = useState(() => clamp(initialRatio))
  const latestRatio = useRef(ratio)
  const [dragging, setDragging] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const pointer = useRef<number | null>(null)
  const horizontal = axis === 'horizontal'

  function move(event: PointerEvent<HTMLDivElement>) {
    if (pointer.current !== event.pointerId || !root.current) return
    const bounds = root.current.getBoundingClientRect()
    const handle = event.currentTarget.getBoundingClientRect()
    const size = horizontal
      ? bounds.width - handle.width
      : bounds.height - handle.height
    const offset = horizontal
      ? event.clientX - bounds.left - handle.width / 2
      : event.clientY - bounds.top - handle.height / 2
    if (size > 0) {
      latestRatio.current = clamp((offset / size) * 100)
      setRatio(latestRatio.current)
    }
  }

  function stop(event: PointerEvent<HTMLDivElement>) {
    if (pointer.current !== event.pointerId) return
    pointer.current = null
    setDragging(false)
    onResizeEnd?.(latestRatio.current)
    // Pointer focus is temporary; keyboard focus still shows the divider.
    if (document.activeElement === event.currentTarget) {
      event.currentTarget.blur()
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const decrease = horizontal ? 'ArrowLeft' : 'ArrowUp'
    const increase = horizontal ? 'ArrowRight' : 'ArrowDown'
    if (![decrease, increase, 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const next = clamp(
      event.key === 'Home'
        ? minRatio
        : event.key === 'End'
          ? maxRatio
          : latestRatio.current + (event.key === decrease ? -5 : 5)
    )
    latestRatio.current = next
    setRatio(next)
    onResizeEnd?.(next)
  }

  const ancestorPreview = useContext(ResizePreviewContext)
  const preview = ancestorPreview || (dragging && placeholderOnResize)

  function renderPane(name: 'first' | 'second', content: ReactNode) {
    const nested = nestedPanes.includes(name)
    const showPlaceholder = preview && !nested
    return (
      <Pane data-split-pane={name}>
        <PaneContent
          inert={preview}
          data-resizing={showPlaceholder || undefined}
        >
          <ResizePreviewContext.Provider value={preview && nested}>
            {content}
          </ResizePreviewContext.Provider>
        </PaneContent>
        {showPlaceholder && (
          <ResizePlaceholder aria-hidden="true" data-resize-placeholder="">
            <Skeleton width="45%" />
            <Skeleton width="72%" />
            <Skeleton variant="rect" width="100%" height="100%" />
          </ResizePlaceholder>
        )}
      </Pane>
    )
  }

  return (
    <Root
      ref={root}
      $ratio={ratio}
      data-split-axis={axis}
      data-dragging={dragging || undefined}
    >
      {renderPane('first', first)}
      <Divider
        role="separator"
        aria-label={label}
        aria-orientation={horizontal ? 'vertical' : 'horizontal'}
        aria-valuemin={minRatio}
        aria-valuemax={maxRatio}
        aria-valuenow={ratio}
        tabIndex={0}
        data-split-divider=""
        data-dragging={dragging}
        onPointerDown={(event) => {
          if (event.button !== 0 || pointer.current !== null) return
          event.preventDefault()
          event.currentTarget.focus({ preventScroll: true })
          pointer.current = event.pointerId
          event.currentTarget.setPointerCapture(event.pointerId)
          setDragging(true)
        }}
        onPointerMove={move}
        onPointerUp={stop}
        onPointerCancel={stop}
        onLostPointerCapture={stop}
        onKeyDown={onKeyDown}
        onDoubleClick={() => {
          latestRatio.current = clamp(resetRatio)
          setRatio(latestRatio.current)
          onResizeEnd?.(latestRatio.current)
        }}
      />
      {renderPane('second', second)}
    </Root>
  )
}
