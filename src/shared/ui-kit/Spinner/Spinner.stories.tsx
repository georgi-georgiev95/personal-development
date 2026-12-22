import type { Meta, StoryObj } from '@storybook/react-vite'
import { Panel } from '@/shared/ui-kit/Panel'
import { Table } from '@/shared/ui-kit/Table'
import { Spinner } from './Spinner'
import { Widget } from './Spinner.styles'

const meta = { title: 'UI-kit/Spinner', component: Spinner } satisfies Meta<
  typeof Spinner
>
export default meta
type Story = StoryObj<typeof meta>
export const Inline: Story = { args: { size: 'small', label: 'Loading quote' } }
export const TableRows: Story = {
  render: () => (
    <Table aria-busy="true">
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Symbol</Table.HeaderCell>
          <Table.HeaderCell numeric>Last</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        <Table.Row>
          <Table.Cell>EUR/USD</Table.Cell>
          <Table.Cell numeric>
            <Spinner size="small" label="Loading EUR/USD price" />
          </Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell colSpan={2} align="center">
            <Spinner label="Loading more rows" />
          </Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
}
export const WholeWidget: Story = {
  render: () => (
    <Widget>
      <Panel aria-label="Market spotlight" aria-busy="true">
        <Spinner
          size="large"
          placement="centered"
          label="Loading market spotlight"
        />
      </Panel>
    </Widget>
  ),
}
