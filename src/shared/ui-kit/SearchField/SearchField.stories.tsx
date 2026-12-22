import type { Meta, StoryObj } from '@storybook/react-vite'
import { SearchField } from './SearchField'
const meta = {
  title: 'UI-kit/SearchField',
  component: SearchField,
  args: { label: 'Find a symbol', placeholder: 'Search symbols' },
} satisfies Meta<typeof SearchField>
export default meta
type Story = StoryObj<typeof meta>
export const Empty: Story = {}
export const Query: Story = { args: { defaultValue: 'eur' } }
