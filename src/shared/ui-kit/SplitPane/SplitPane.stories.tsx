import type { Meta, StoryObj } from '@storybook/react-vite'
import { Panel } from '@/shared/ui-kit/Panel'
import { SplitPane } from './SplitPane'
import { styled } from '@linaria/react'

const Canvas = styled.div`
  display: flex;
  block-size: var(--dw-grid-scroll-height);
`

const meta = { title: 'UI-kit/SplitPane', component: SplitPane } satisfies Meta<
  typeof SplitPane
>
export default meta
type Story = StoryObj<typeof meta>
export const Workspace: Story = {
  args: {
    label: 'Resize workspace',
    first: (
      <Panel>
        <Panel.Header>Watchlist</Panel.Header>
      </Panel>
    ),
    second: (
      <SplitPane
        axis="vertical"
        label="Resize chart and details"
        first={
          <Panel>
            <Panel.Header>Chart</Panel.Header>
          </Panel>
        }
        second={
          <Panel>
            <Panel.Header>Details</Panel.Header>
          </Panel>
        }
      />
    ),
    initialRatio: 65,
    nestedPanes: ['second'],
  },
  render: (args) => (
    <Canvas>
      <SplitPane {...args} />
    </Canvas>
  ),
}
