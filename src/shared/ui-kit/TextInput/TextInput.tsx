import type { ComponentPropsWithRef } from 'react'
import { Input } from './TextInput.styles'

export function TextInput(props: ComponentPropsWithRef<'input'>) {
  return <Input type="text" {...props} />
}
