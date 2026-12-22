import { Root } from './LineChart.styles'

interface LineChartProps {
  values: readonly number[]
  label: string
}

export function LineChart({ values, label }: LineChartProps) {
  const valid = values.filter(Number.isFinite)
  const min = Math.min(...valid)
  const max = Math.max(...valid)
  const points = valid
    .map((value, index) => {
      const x = 4 + (index * 312) / Math.max(1, valid.length - 1)
      const y = max === min ? 60 : 108 - ((value - min) * 96) / (max - min)
      return `${x},${y}`
    })
    .join(' ')

  return (
    <Root
      viewBox="0 0 320 120"
      preserveAspectRatio="none"
      role="img"
      aria-label={label}
    >
      {[12, 36, 60, 84, 108].map((y) => (
        <line key={y} x1="0" x2="320" y1={y} y2={y} />
      ))}
      {valid.length > 1 && <polyline points={points} />}
    </Root>
  )
}
