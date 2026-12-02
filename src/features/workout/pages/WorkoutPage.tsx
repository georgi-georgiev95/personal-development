import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { Button, ChoiceCard, Modal, Text } from '@/shared/ui-kit'
import { useThemePreference } from '@/shared/styles/themePreference'
import {
  copy,
  equipment,
  equipmentFor,
  equipmentSummary,
  exerciseName,
  exercisesFor,
  focuses,
  localize,
  muscle,
  planNames,
  replacementOptions,
  workoutIndexes,
  type Focus,
} from '@/features/workout/workoutCatalog'
import {
  Actions,
  Content,
  ExerciseFigure,
  ExerciseList,
  ExerciseRow,
  Header,
  Picker,
  Preferences,
  Shell,
  Stack,
  backButton,
  dialogClass,
  exerciseButton,
} from '@/features/workout/pages/WorkoutPage.styles'
import {
  emptySession,
  loadWorkoutSession,
  saveWorkoutSession,
} from '@/features/workout/workoutSession'

const focusGroups = [
  { title: null, keys: ['full', 'push', 'pull'] },
  { title: 'groups', keys: ['chest', 'back', 'arms', 'shoulders', 'legs'] },
  {
    title: 'combinations',
    keys: ['chestTriceps', 'backBiceps', 'shouldersLegs'],
  },
] as const satisfies readonly {
  title: keyof typeof copy | null
  keys: readonly Focus[]
}[]

export default function WorkoutPage() {
  const [session, setSession] = useState(loadWorkoutSession)
  const [status, setStatus] = useState<'saved' | 'saveFailed' | null>(null)
  const { mode, toggle } = useThemePreference()
  const shell = useRef<HTMLDivElement>(null)
  const intro = useRef<HTMLDivElement>(null)
  const previousStep = useRef('')
  const scroll = useRef(session.scroll)
  const { focus, setting, workout, replacements, panel, language } = session
  const label = (values: readonly string[]) => localize(values, language)
  const t = (key: keyof typeof copy) => label(copy[key])

  const step =
    workout !== null
      ? 'workout'
      : setting
        ? 'choices'
        : focus
          ? 'setting'
          : 'focus'
  const exercises =
    focus && setting && workout !== null
      ? exercisesFor(focus, setting, workout).map((exercise, index) => ({
          ...exercise,
          slot: replacements[index] ?? exercise.slot,
        }))
      : []
  const activeExercise = panel ? exercises[panel.index] : undefined
  const title =
    setting && workout !== null
      ? label(planNames[setting][workout])
      : setting
        ? t('choices')
        : focus
          ? t('location')
          : t('title')
  const subtitle = focus
    ? [label(focuses[focus][0]), setting && t(setting)]
        .filter(Boolean)
        .join(' · ')
    : t('selectFocus')

  useEffect(() => {
    document.documentElement.lang = language
    return () => {
      document.documentElement.lang = 'en'
    }
  }, [language])

  useLayoutEffect(() => {
    const scroller = shell.current?.closest('main')
    if (previousStep.current && previousStep.current !== step) {
      intro.current?.focus({ preventScroll: true })
      scroll.current = 0
    }
    if (scroller) scroller.scrollTop = scroll.current
    previousStep.current = step
  }, [step])

  useEffect(() => {
    saveWorkoutSession({ ...session, scroll: scroll.current })
    const scroller = shell.current?.closest('main')
    function recordScroll() {
      scroll.current = scroller?.scrollTop ?? 0
      saveWorkoutSession({ ...session, scroll: scroll.current })
    }
    scroller?.addEventListener('scroll', recordScroll, { passive: true })
    return () => scroller?.removeEventListener('scroll', recordScroll)
  }, [session])

  const onPanelChange = useCallback((open: boolean) => {
    if (!open) setSession((current) => ({ ...current, panel: null }))
  }, [])

  function back() {
    setStatus(null)
    setSession((current) => {
      if (current.workout !== null)
        return { ...current, workout: null, replacements: {}, panel: null }
      if (current.setting) return { ...current, setting: null }
      return { ...current, focus: null }
    })
  }

  function saveWorkout() {
    try {
      const file = new Blob(
        [
          `${title}\n${subtitle}\n${t('savedOn')} ${new Intl.DateTimeFormat(language).format(new Date())}\n\n`,
          exercises
            .map(
              (exercise, index) =>
                `${index + 1}. ${exerciseName(exercise, language)}`
            )
            .join('\n'),
        ],
        { type: 'text/plain;charset=utf-8' }
      )
      const url = URL.createObjectURL(file)
      const link = document.createElement('a')
      link.download = `${title}.txt`
      link.href = url
      link.click()
      setTimeout(() => URL.revokeObjectURL(url), 0)
      setStatus('saved')
    } catch {
      setStatus('saveFailed')
    }
  }

  return (
    <Shell ref={shell}>
      <Header>
        <Button
          className={backButton}
          variant="quiet"
          type="button"
          onClick={() => {
            setStatus(null)
            setSession({ ...emptySession, language })
          }}
        >
          <Text as="span" weight="semibold">
            {t('brand')}
          </Text>
        </Button>
        <Preferences>
          <Button
            variant="secondary"
            type="button"
            aria-label={language === 'en' ? 'Български' : 'English'}
            onClick={() =>
              setSession({
                ...session,
                language: language === 'en' ? 'bg' : 'en',
              })
            }
          >
            {language === 'en' ? 'BG' : 'EN'}
          </Button>
          <Button
            variant="secondary"
            type="button"
            aria-label={mode === 'light' ? t('dark') : t('light')}
            onClick={toggle}
          >
            <span
              data-theme-icon={mode === 'light' ? 'moon' : 'sun'}
              aria-hidden="true"
            />
          </Button>
        </Preferences>
      </Header>
      <Content>
        <Stack ref={intro} tabIndex={-1}>
          {focus && (
            <Button
              className={backButton}
              variant="quiet"
              type="button"
              onClick={back}
            >
              <span aria-hidden="true">‹&nbsp;</span>
              {t('back')}
            </Button>
          )}
          <Text as="h1" size="title" weight="bold">
            {title}
          </Text>
          <Text tone="muted">{subtitle}</Text>
        </Stack>

        {!focus &&
          focusGroups.map(({ title: groupTitle, keys }) => (
            <Stack key={keys[0]}>
              {groupTitle && (
                <Text as="h2" size="sm" weight="semibold">
                  {t(groupTitle)}
                </Text>
              )}
              <Picker>
                {keys.map((key) => (
                  <ChoiceCard
                    key={key}
                    compact
                    title={label(focuses[key][0])}
                    onClick={() => setSession({ ...session, focus: key })}
                  />
                ))}
              </Picker>
            </Stack>
          ))}

        {focus && !setting && (
          <Stack>
            <ChoiceCard
              title={t('gym')}
              caption={t('gymHint')}
              onClick={() => setSession({ ...session, setting: 'gym' })}
            />
            <ChoiceCard
              title={t('home')}
              caption={t('homeHint')}
              onClick={() => setSession({ ...session, setting: 'home' })}
            />
          </Stack>
        )}

        {focus && setting && workout === null && (
          <Stack>
            {workoutIndexes.map((index) => (
              <ChoiceCard
                key={index}
                title={label(planNames[setting][index])}
                caption={equipmentSummary(
                  exercisesFor(focus, setting, index),
                  language
                )}
                onClick={() => setSession({ ...session, workout: index })}
              />
            ))}
          </Stack>
        )}

        {workout !== null && (
          <>
            <Stack>
              <Text as="h2" size="sm" weight="semibold">
                {t('exercises')}
              </Text>
              <ExerciseList>
                {exercises.map((exercise, index) => {
                  const name = exerciseName(exercise, language)
                  return (
                    <ExerciseRow key={index}>
                      <Button
                        className={exerciseButton}
                        variant="quiet"
                        type="button"
                        onClick={() =>
                          setSession({
                            ...session,
                            panel: { kind: 'details', index },
                          })
                        }
                      >
                        <Text as="span" weight="semibold">
                          {name}
                        </Text>
                        <Text as="span" size="sm" tone="muted">
                          {label(equipment[equipmentFor(exercise)])}
                        </Text>
                      </Button>
                      <Button
                        variant="secondary"
                        type="button"
                        aria-label={`${t('replace')} · ${name}`}
                        onClick={() =>
                          setSession({
                            ...session,
                            panel: { kind: 'replace', index },
                          })
                        }
                      >
                        {t('replace')}
                      </Button>
                    </ExerciseRow>
                  )
                })}
              </ExerciseList>
            </Stack>
            <Actions>
              <Button type="button" onClick={saveWorkout}>
                {t('save')}
              </Button>
              {status && (
                <Text
                  role="status"
                  tone={status === 'saved' ? 'default' : 'error'}
                >
                  {t(status)}
                </Text>
              )}
            </Actions>
          </>
        )}

        {panel && setting && activeExercise && (
          <Modal
            open
            label={
              panel.kind === 'replace'
                ? t('alternatives')
                : exerciseName(activeExercise, language)
            }
            className={dialogClass}
            showCloseButton={false}
            onOpenChange={onPanelChange}
          >
            <Modal.Header>
              <Text as="h2" size="lg" weight="semibold">
                {panel.kind === 'replace'
                  ? t('alternatives')
                  : exerciseName(activeExercise, language)}
              </Text>
              <Button
                variant="secondary"
                type="button"
                onClick={() => onPanelChange(false)}
              >
                {t('close')}
              </Button>
            </Modal.Header>
            <Modal.Content>
              {panel.kind === 'replace' ? (
                <>
                  <Text tone="muted" size="sm">
                    {exerciseName(activeExercise, language)} ·{' '}
                    {label(muscle[activeExercise.group])}
                  </Text>
                  {replacementOptions(activeExercise, setting).map(
                    (alternative) => (
                      <ChoiceCard
                        key={alternative.slot}
                        title={exerciseName(alternative, language)}
                        caption={label(equipment[equipmentFor(alternative)])}
                        onClick={() => {
                          setStatus(null)
                          setSession({
                            ...session,
                            panel: null,
                            replacements: {
                              ...replacements,
                              [panel.index]: alternative.slot,
                            },
                          })
                        }}
                      />
                    )
                  )}
                </>
              ) : (
                <>
                  <ExerciseFigure>
                    <Text tone="muted" size="sm">
                      {t('exerciseImage')}
                    </Text>
                  </ExerciseFigure>
                  <Text>
                    {t('target')} · {label(muscle[activeExercise.group])}
                  </Text>
                  <Text>
                    {t('equipment')} ·{' '}
                    {label(equipment[equipmentFor(activeExercise)])}
                  </Text>
                  <Text as="h3" size="sm" weight="semibold">
                    {t('instruction')}
                  </Text>
                  <Text tone="muted" size="sm">
                    {t('example')}
                  </Text>
                </>
              )}
            </Modal.Content>
          </Modal>
        )}
      </Content>
    </Shell>
  )
}
