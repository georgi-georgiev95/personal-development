import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { ChoiceCard } from '@/shared/ui-kit/ChoiceCard'

it('activates by keyboard without submitting its surrounding form', async () => {
  const user = userEvent.setup()
  const onClick = vi.fn()
  const onSubmit = vi.fn((event) => event.preventDefault())
  render(
    <form onSubmit={onSubmit}>
      <ChoiceCard
        title="Public FX"
        caption="Currency pairs"
        onClick={onClick}
      />
    </form>
  )

  await user.tab()
  expect(
    screen.getByRole('button', { name: 'Public FX Currency pairs' })
  ).toHaveFocus()
  await user.keyboard('{Enter}')
  expect(onClick).toHaveBeenCalledOnce()
  expect(onSubmit).not.toHaveBeenCalled()
})

it('respects disabled choices', async () => {
  const onClick = vi.fn()
  render(<ChoiceCard title="Public FX" disabled onClick={onClick} />)
  await userEvent.click(screen.getByRole('button', { name: 'Public FX' }))
  expect(onClick).not.toHaveBeenCalled()
})
