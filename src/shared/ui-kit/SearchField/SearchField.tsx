import type { ComponentPropsWithRef } from 'react'
import { Input, Root } from './SearchField.styles'

interface SearchFieldProps extends Omit<
  ComponentPropsWithRef<'input'>,
  'type' | 'aria-label'
> {
  label: string
}

export function SearchField({ label, ...props }: SearchFieldProps) {
  return (
    <Root>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 5 5" />
      </svg>
      <Input {...props} type="search" aria-label={label} />
    </Root>
  )
}
