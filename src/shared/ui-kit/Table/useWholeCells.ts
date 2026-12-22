import { useLayoutEffect, useRef, useState } from 'react'

export function fitTracks(
  available: number,
  preferred: number,
  minimum: number,
  total = Infinity
) {
  const count = Math.max(
    1,
    Math.min(
      total,
      Math.round(available / preferred),
      Math.floor(available / minimum)
    )
  )
  return { count, size: available / count }
}

interface FittedGrid {
  visibleRows: number
  rowHeight: number
  headerHeight: number
  columnWidth: number
  tableWidth: number
}

function sameFit(a: FittedGrid | null, b: FittedGrid) {
  return (
    a !== null &&
    Object.keys(b).every(
      (key) =>
        Math.abs(a[key as keyof FittedGrid] - b[key as keyof FittedGrid]) < 0.01
    )
  )
}

// Fit an integer number of tracks to the actual scrollport. Native scroll
// snapping then moves by whole cells, including at the final scroll position.
export function useWholeCells(enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState<FittedGrid | null>(null)
  const previous = useRef<FittedGrid | null>(null)

  useLayoutEffect(() => {
    const root = ref.current
    if (!enabled || !root || typeof ResizeObserver === 'undefined') return
    let frame = 0
    let observed: HTMLTableElement | null = null

    function measure() {
      if (!root || !root.clientWidth || !root.clientHeight) return
      const table = root.querySelector('table')
      if (!table) return
      if (observed !== table) {
        if (observed) resize.unobserve(observed)
        observed = table
        resize.observe(table)
      }
      const headers = Array.from(table.tHead?.rows[0]?.cells ?? [])
      if (!headers.length) return
      const headerHeight = Math.max(
        ...headers.map((cell) => cell.getBoundingClientRect().height)
      )
      const availableHeight = root.clientHeight - headerHeight
      if (availableHeight <= 0) return
      const tokens = getComputedStyle(root)
      const token = (name: string, fallback: number) =>
        parseFloat(tokens.getPropertyValue(name)) || fallback
      const fittedRows = fitTracks(
        availableHeight,
        token('--dw-table-row-height', 34),
        token('--dw-table-row-min', 30)
      )
      const rowHeight = fittedRows.size
      const pinned = headers.filter((cell) => cell.hasAttribute('data-pin'))
      const pinnedWidth = pinned.reduce(
        (width, cell) =>
          width +
          (cell.dataset.pin === 'second'
            ? token('--dw-table-pin-second', 176)
            : token('--dw-table-pin-first', 100)),
        0
      )
      const remaining = headers.length - pinned.length
      const wide = table.dataset.layout === 'wide'
      const availableWidth = Math.max(1, root.clientWidth - pinnedWidth)
      const columnWidth =
        wide && remaining > 0
          ? fitTracks(
              availableWidth,
              token('--dw-table-column-width', 103),
              token('--dw-table-column-min', 90),
              remaining
            ).size
          : 0
      const tableWidth =
        wide && remaining > 0
          ? pinnedWidth + columnWidth * remaining
          : root.clientWidth
      const next = {
        visibleRows: fittedRows.count,
        rowHeight,
        headerHeight,
        columnWidth,
        tableWidth,
      }
      setFit((current) => (sameFit(current, next) ? current : next))
    }

    function schedule() {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        measure()
      })
    }
    const resize = new ResizeObserver(schedule)
    resize.observe(root)
    const mutations = new MutationObserver(schedule)
    mutations.observe(root, { subtree: true, childList: true })
    measure()
    return () => {
      resize.disconnect()
      mutations.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [enabled])

  useLayoutEffect(() => {
    const root = ref.current
    if (!root || !fit || !enabled) return
    const old = previous.current
    previous.current = fit
    if (!old) return
    // Preserve logical row/column index when the tile is resized.
    root.scrollTop = Math.round(root.scrollTop / old.rowHeight) * fit.rowHeight
    root.scrollLeft =
      old.columnWidth && fit.columnWidth
        ? Math.round(root.scrollLeft / old.columnWidth) * fit.columnWidth
        : 0
  }, [fit, enabled])

  useLayoutEffect(() => {
    const root = ref.current
    if (!enabled || !root) return
    let pendingX = 0
    let pendingY = 0
    const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false
    const clampOffset = (value: number, step: number, max: number) =>
      step > 0 ? Math.min(max, Math.max(0, Math.round(value / step) * step)) : 0

    function snap() {
      const current = previous.current
      if (!root || !current) return
      const x = clampOffset(
        root.scrollLeft,
        current.columnWidth,
        root.scrollWidth - root.clientWidth
      )
      const y = clampOffset(
        root.scrollTop,
        current.rowHeight,
        root.scrollHeight - root.clientHeight
      )
      if (Math.abs(root.scrollLeft - x) > 0.75) root.scrollLeft = x
      if (Math.abs(root.scrollTop - y) > 0.75) root.scrollTop = y
    }

    function onWheel(event: WheelEvent) {
      const current = previous.current
      if (!root || !current || event.ctrlKey) return
      const scrollableX =
        root.scrollWidth > root.clientWidth && current.columnWidth > 0
      const scrollableY = root.scrollHeight > root.clientHeight
      if (!scrollableX && !scrollableY) return
      event.preventDefault()
      const deltaX =
        event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX
      const deltaY = event.shiftKey && !event.deltaX ? 0 : event.deltaY
      const unitX =
        event.deltaMode === 1
          ? current.columnWidth
          : event.deltaMode === 2
            ? root.clientWidth
            : 1
      const unitY =
        event.deltaMode === 1
          ? current.rowHeight
          : event.deltaMode === 2
            ? root.clientHeight
            : 1
      if (scrollableX && deltaX) {
        if (Math.sign(pendingX) !== Math.sign(deltaX)) pendingX = 0
        pendingX += deltaX * unitX
        const steps = Math.trunc(pendingX / current.columnWidth)
        if (steps) {
          pendingX -= steps * current.columnWidth
          root.scrollLeft = clampOffset(
            root.scrollLeft + steps * current.columnWidth,
            current.columnWidth,
            root.scrollWidth - root.clientWidth
          )
        }
      }
      if (scrollableY && deltaY) {
        if (Math.sign(pendingY) !== Math.sign(deltaY)) pendingY = 0
        pendingY += deltaY * unitY
        const steps = Math.trunc(pendingY / current.rowHeight)
        if (steps) {
          pendingY -= steps * current.rowHeight
          root.scrollTop = clampOffset(
            root.scrollTop + steps * current.rowHeight,
            current.rowHeight,
            root.scrollHeight - root.clientHeight
          )
        }
      }
    }

    // Touch scrolling keeps native momentum; desktop wheel and scrollbar
    // movement stay on complete tracks, including diagonal scrolling.
    if (!coarse) root.addEventListener('scroll', snap, { passive: true })
    root.addEventListener('scrollend', snap)
    root.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      root.removeEventListener('scroll', snap)
      root.removeEventListener('scrollend', snap)
      root.removeEventListener('wheel', onWheel)
    }
  }, [enabled])

  return { ref, fit: enabled ? fit : null }
}
