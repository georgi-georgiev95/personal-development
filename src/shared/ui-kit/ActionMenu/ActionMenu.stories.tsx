import type { Meta, StoryObj } from '@storybook/react-vite'
import { ActionMenu } from './ActionMenu'
const meta = {
  title: 'UI-kit/ActionMenu',
  component: ActionMenu,
  args: {
    label: 'Add widget',
    items: [{ id: 'watchlist', label: 'Watchlist', onSelect: () => {} }],
  },
} satisfies Meta<typeof ActionMenu>
export default meta
export const Default: StoryObj<typeof meta> = {}
export const IconOnly: StoryObj<typeof meta> = {
  args: {
    label: 'Workspace options',
    iconOnly: true,
    items: [
      { id: 'rename', label: 'Rename workspace', onSelect: () => {} },
      {
        id: 'delete',
        label: 'Delete workspace',
        destructive: true,
        onSelect: () => {},
      },
    ],
  },
}
