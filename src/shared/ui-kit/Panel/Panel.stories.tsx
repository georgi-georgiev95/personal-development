import type { Meta, StoryObj } from '@storybook/react-vite'
import { Panel } from './Panel'
const meta = { title: 'UI-kit/Panel', component: Panel } satisfies Meta<
  typeof Panel
>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {
  render: () => (
    <Panel aria-label="Market spotlight">
      <Panel.Header>Market spotlight</Panel.Header>
      <Panel.Content>EUR/USD</Panel.Content>
    </Panel>
  ),
}

export const EmptyWidget: Story = {
  render: () => (
    <Panel.Frame>
      <Panel aria-label="Empty widget">
        <Panel.Header>
          <Panel.Toolbar>Widget controls</Panel.Toolbar>
        </Panel.Header>
        <Panel.Content>
          <Panel.Empty>
            <Panel.EmptyMessage>
              Choose a widget to get started
            </Panel.EmptyMessage>
          </Panel.Empty>
        </Panel.Content>
      </Panel>
    </Panel.Frame>
  ),
}
