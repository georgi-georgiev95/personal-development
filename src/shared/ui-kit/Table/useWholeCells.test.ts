import { expect, it } from 'vitest'
import { fitTracks } from './useWholeCells'

it('fits whole tracks to the available size without leaving unused pixels', () => {
  expect(fitTracks(270, 34, 30)).toEqual({ count: 8, size: 33.75 })
  expect(fitTracks(1060, 103, 90)).toEqual({ count: 10, size: 106 })
  const narrow = fitTracks(250, 103, 90)
  expect(narrow.count).toBe(2)
  expect(narrow.count * narrow.size).toBe(250)
  expect(fitTracks(400, 103, 90, 3).count).toBe(3)
})
