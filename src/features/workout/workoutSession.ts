import {
  exercisesFor,
  focuses,
  type Focus,
  type Language,
  type Setting,
  type Workout,
} from '@/features/workout/workoutCatalog'

type ExercisePanel = { kind: 'details' | 'replace'; index: number }

export type WorkoutSession = {
  focus: Focus | null
  setting: Setting | null
  workout: Workout | null
  replacements: Record<number, number>
  panel: ExercisePanel | null
  scroll: number
  language: Language
}

const storageKey = 'gym-workout-session-v1'

export const emptySession: WorkoutSession = {
  focus: null,
  setting: null,
  workout: null,
  replacements: {},
  panel: null,
  scroll: 0,
  language: 'en',
}

export function loadWorkoutSession(): WorkoutSession {
  try {
    const saved = JSON.parse(
      window.localStorage.getItem(storageKey) ?? 'null'
    ) as Partial<WorkoutSession> | null
    if (!saved) return emptySession
    const language = saved.language === 'bg' ? 'bg' : 'en'
    const focus =
      saved.focus && Object.hasOwn(focuses, saved.focus) ? saved.focus : null
    const setting =
      focus && (saved.setting === 'gym' || saved.setting === 'home')
        ? saved.setting
        : null
    const workout =
      setting &&
      (saved.workout === 0 || saved.workout === 1 || saved.workout === 2)
        ? saved.workout
        : null
    if (!focus || !setting || workout === null)
      return { ...emptySession, language, focus, setting }

    const exercises = exercisesFor(focus, setting, workout)
    const replacements: Record<number, number> = {}
    exercises.forEach((_, index) => {
      const replacement = saved.replacements?.[index]
      if (
        typeof replacement === 'number' &&
        Number.isInteger(replacement) &&
        replacement >= 0 &&
        replacement <= (setting === 'gym' ? 4 : 3)
      )
        replacements[index] = replacement
    })
    const panel =
      saved.panel &&
      (saved.panel.kind === 'details' || saved.panel.kind === 'replace') &&
      Number.isInteger(saved.panel.index) &&
      saved.panel.index >= 0 &&
      saved.panel.index < exercises.length
        ? saved.panel
        : null
    const scroll =
      typeof saved.scroll === 'number' && Number.isFinite(saved.scroll)
        ? Math.max(0, saved.scroll)
        : 0
    return { language, focus, setting, workout, replacements, panel, scroll }
  } catch {
    return emptySession
  }
}

export function saveWorkoutSession(session: WorkoutSession): void {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(session))
  } catch {
    // Keep the workout usable when device storage is unavailable.
  }
}
