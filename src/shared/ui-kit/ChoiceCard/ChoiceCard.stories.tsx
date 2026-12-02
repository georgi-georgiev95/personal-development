import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChoiceCard } from '@/shared/ui-kit/ChoiceCard'

const meta = {
  title: 'UI-kit/ChoiceCard',
  component: ChoiceCard,
  args: { title: 'Strength basics', caption: 'Squat rack · Dumbbells' },
} satisfies Meta<typeof ChoiceCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Compact: Story = {
  args: { title: 'Legs', caption: undefined, compact: true },
}
export const Disabled: Story = { args: { disabled: true } }
