import { css } from '@linaria/core'
import { styled } from '@linaria/react'

export const Shell = styled.div`
  width: 100%;
  max-inline-size: var(--workout-size-frame);
  margin-inline: auto;
  padding-inline: var(--workout-space-xl);
`

export const Header = styled.header`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: var(--workout-space-sm);
  padding-block: var(--workout-space-lg) var(--workout-space-xl);
  border-block-end: var(--workout-size-hairline) solid var(--color-border);
`

export const Preferences = styled.div`
  display: flex;
  align-items: center;
  gap: var(--workout-space-sm);
`

export const Content = styled.div`
  display: grid;
  gap: var(--workout-space-xl);
  padding-block: var(--workout-space-xl) var(--workout-space-3xl);
  line-height: var(--workout-font-leading);
`

export const Stack = styled.div`
  display: grid;
  gap: var(--workout-space-sm);
`

export const Picker = styled.div`
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(min(100%, var(--workout-size-picker-card)), 1fr)
  );
  gap: var(--workout-space-sm);
`

export const Actions = styled.div`
  display: flex;
  align-items: start;
  flex-wrap: wrap;
  gap: var(--workout-space-md);
`

export const ExerciseList = styled.ol`
  display: grid;
  gap: var(--workout-space-sm);
`

export const ExerciseRow = styled.li`
  display: flex;
  align-items: center;
  min-inline-size: 0;
  gap: var(--workout-space-sm);
  background: var(--color-surface);
  border: var(--workout-size-hairline) solid var(--color-border);
  border-radius: var(--workout-radius-panel);
  padding: var(--workout-space-sm);
`

export const exerciseButton = css`
  && {
    flex: 1;
    flex-direction: column;
    align-items: start;
    justify-content: center;
    min-inline-size: 0;
    text-align: start;
  }
`

export const backButton = css`
  && {
    justify-self: start;
    margin-inline-start: calc(-1 * var(--workout-space-md));
  }
`

export const dialogClass = css`
  && {
    width: calc(100% - var(--workout-space-xl));
    max-inline-size: var(--workout-size-frame);
    margin: 0;
    padding: var(--workout-space-lg);
    border: var(--workout-size-hairline) solid var(--color-border);
    border-radius: var(--workout-radius-panel);
    box-shadow: none;
    line-height: var(--workout-font-leading);
  }
`

export const ExerciseFigure = styled.div`
  display: grid;
  place-items: center;
  min-block-size: var(--workout-size-figure);
  border-radius: var(--workout-radius-control);
  background: var(--color-raised);
`
