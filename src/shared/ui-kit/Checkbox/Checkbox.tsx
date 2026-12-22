import { useEffect, useRef } from 'react'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { Control, Root } from './Checkbox.styles'

interface CheckboxProps extends Omit<
  ComponentPropsWithoutRef<'input'>,
  'type' | 'children'
> {
  label?: ReactNode
  indeterminate?: boolean
}

export function Checkbox({
  label,
  indeterminate = false,
  ...props
}: CheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate
  }, [indeterminate])

  return (
    <Root>
      <Control {...props} type="checkbox" ref={inputRef} />
      {label != null && <span>{label}</span>}
    </Root>
  )
}
