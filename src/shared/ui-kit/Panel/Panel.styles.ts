import { styled } from '@linaria/react'

export const Root = styled.section`
  min-inline-size: 0;
  background: var(--dw-surface);
  border: var(--dw-border-width) solid var(--dw-border);
  border-radius: var(--dw-radius-panel);
  color: var(--dw-text);
`

export const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--dw-space-2);
  padding: var(--dw-space-4);
`

export const Content = styled.div`
  min-inline-size: 0;
  padding: var(--dw-space-4);
  padding-block-start: 0;
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--dw-space-2);
  min-inline-size: 0;
  --dw-control-height: var(--dw-toolbar-control-height);
  --dw-control-padding-block: var(--dw-space-1);

  @media (max-width: 760px) {
    --dw-control-height: var(--dw-touch-target);
  }
`

export const Empty = styled.div`
  flex: 1;
  min-block-size: 0;
  display: grid;
  place-items: center;
  border: var(--dw-border-width) dashed var(--dw-border-strong);
  border-radius: var(--dw-radius-panel);
  background: var(--dw-surface-inset);
  overflow: hidden;
`

export const EmptyMessage = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--dw-space-3);
  padding: var(--dw-space-4);
`

export const Frame = styled.div`
  container-type: size;
  position: relative;
  display: flex;
  flex: 1;
  min-inline-size: 0;
  min-block-size: 0;
  overflow: hidden;
  > section {
    flex: 1;
    min-block-size: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  > section > header {
    align-items: flex-start;
    padding: var(--dw-space-3);
    gap: var(--dw-space-2);
  }
  > section > [data-panel-content] {
    display: flex;
    flex: 1;
    min-block-size: 0;
    flex-direction: column;
    padding: 0 var(--dw-space-3) var(--dw-space-3);
    gap: var(--dw-space-2);
  }
`

export const Toolbar = styled(Actions)`
  flex: 1;
  > span:has(select) {
    max-inline-size: min(250px, 100%);
  }
  > label {
    flex: 1;
    min-inline-size: min(140px, 100%);
    max-inline-size: 230px;
  }
  @container (max-width: 520px) {
    flex-wrap: nowrap;
    > span:has(select),
    > label {
      flex: 1;
      min-inline-size: 0;
      max-inline-size: 100%;
    }
    > [data-overflow-action] {
      display: none;
    }
  }
`

export const Status = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--dw-space-2);
  flex-shrink: 0;
  color: var(--dw-text-muted);
  font-size: var(--dw-font-caption);
  @container (max-height: 220px) {
    display: none;
  }
`
