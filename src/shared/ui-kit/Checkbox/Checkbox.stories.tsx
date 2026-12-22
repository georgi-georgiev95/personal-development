import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from './Checkbox'

const meta = {
  title: 'UI-kit/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div data-daywise-theme="dark">
        <Story />
      </div>
    ),
  ],
  args: { label: 'EUR/USD' },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Available: Story = {}
export const InWatchlist: Story = { args: { defaultChecked: true } }
export const Saving: Story = { args: { defaultChecked: true, disabled: true } }
export const Mixed: Story = {
  args: { label: 'All symbols', indeterminate: true },
}
