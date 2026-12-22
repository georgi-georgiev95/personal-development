import type { Meta, StoryObj } from '@storybook/react-vite'
import { LineChart } from './LineChart'
const meta = {
  title: 'UI-kit/LineChart',
  component: LineChart,
  args: {
    label: 'Illustrative intraday move',
    values: [4, 3, 5, 6, 4, 7, 6, 8, 10],
  },
} satisfies Meta<typeof LineChart>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
