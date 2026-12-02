import type { ComponentPropsWithoutRef } from 'react'
import {
  Card,
  Label,
  Caption,
  Chevron,
} from '@/shared/ui-kit/ChoiceCard/ChoiceCard.styles'

interface ChoiceCardProps extends Omit<
  ComponentPropsWithoutRef<'button'>,
  'children' | 'title' | 'type'
> {
  title: string
  caption?: string
  compact?: boolean
}

export function ChoiceCard({
  title,
  caption,
  compact,
  ...buttonProps
}: ChoiceCardProps) {
  return (
    <Card {...buttonProps} type="button" data-compact={compact || undefined}>
      <Label>{title}</Label>
      {caption && (
        <>
          {' '}
          <Caption>{caption}</Caption>
        </>
      )}
      <Chevron aria-hidden="true">›</Chevron>
    </Card>
  )
}
