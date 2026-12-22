import type { ComponentPropsWithoutRef } from 'react'
import {
  Root,
  Header,
  Content,
  Actions as ActionsRoot,
  Empty as EmptyRoot,
  EmptyMessage as EmptyMessageRoot,
  Frame as FrameRoot,
  Toolbar as ToolbarRoot,
  Status as StatusRoot,
} from './Panel.styles'

export function Panel(props: ComponentPropsWithoutRef<'section'>) {
  return <Root {...props} />
}

// eslint-disable-next-line @typescript-eslint/no-namespace
export namespace Panel {
  export const Actions = ActionsRoot
  export const Empty = EmptyRoot
  export const EmptyMessage = EmptyMessageRoot
  export const Frame = FrameRoot
  export const Toolbar = ToolbarRoot
  export const Status = StatusRoot

  export function Header(props: ComponentPropsWithoutRef<'header'>) {
    return <HeaderRoot {...props} />
  }

  export function Content(props: ComponentPropsWithoutRef<'div'>) {
    return <ContentRoot data-panel-content="" {...props} />
  }
}

const HeaderRoot = Header
const ContentRoot = Content
