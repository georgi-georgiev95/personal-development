import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextInput } from './TextInput'
const meta = {
  title: 'UI-kit/TextInput',
  component: TextInput,
  args: { 'aria-label': 'Name', placeholder: 'Name' },
} satisfies Meta<typeof TextInput>
export default meta
export const Default: StoryObj<typeof meta> = {}
