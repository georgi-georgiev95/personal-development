export const copy = {
  brand: ['Gym Workouts', 'Тренировки'],
  title: ['What are you training?', 'Какво ще тренираш?'],
  selectFocus: [
    'Choose a focus for today’s workout.',
    'Избери фокус за днешната тренировка.',
  ],
  groups: ['Muscle groups', 'Мускулни групи'],
  combinations: ['Combinations', 'Комбинации'],
  location: ['Where are you training?', 'Къде ще тренираш?'],
  gym: ['Gym', 'Фитнес'],
  home: ['Home', 'У дома'],
  gymHint: ['Free weights and machines', 'Свободни тежести и машини'],
  homeHint: [
    'Bodyweight and basic equipment',
    'Собствено тегло и основно оборудване',
  ],
  choices: ['Choose a workout', 'Избери тренировка'],
  exercises: ['Exercises', 'Упражнения'],
  back: ['Back', 'Назад'],
  replace: ['Replace', 'Смени'],
  alternatives: ['Choose a replacement', 'Избери замяна'],
  close: ['Close', 'Затвори'],
  equipment: ['Equipment', 'Оборудване'],
  target: ['Target muscles', 'Целеви мускули'],
  exerciseImage: ['Exercise image', 'Изображение на упражнението'],
  instruction: ['Instructions', 'Инструкции'],
  save: ['Save workout', 'Запази тренировката'],
  saved: ['Workout copy downloaded.', 'Копието на тренировката е изтеглено.'],
  light: ['Switch to light theme', 'Превключи към светла тема'],
  dark: ['Switch to dark theme', 'Превключи към тъмна тема'],
  savedOn: ['Saved on', 'Запазена на'],
  saveFailed: [
    'Could not save this workout. Try again.',
    'Тренировката не беше запазена. Опитай отново.',
  ],
  example: [
    'Exercise instructions will appear here.',
    'Тук ще се показват инструкциите за упражнението.',
  ],
}

export const equipment = {
  body: ['Bodyweight only', 'Само собствено тегло'],
  rack: ['Squat rack', 'Стойка за клек'],
  dumbbell: ['Dumbbells', 'Дъмбели'],
  band: ['Resistance band', 'Ластик'],
  machine: ['Machine', 'Машина'],
  cable: ['Cable machine', 'Скрипец'],
}

export const muscle = {
  chest: ['Chest', 'Гърди'],
  back: ['Back', 'Гръб'],
  arms: ['Arms', 'Ръце'],
  biceps: ['Biceps', 'Бицепс'],
  triceps: ['Triceps', 'Трицепс'],
  shoulders: ['Shoulders', 'Рамене'],
  legs: ['Legs', 'Крака'],
}

export const focuses = {
  full: [
    ['Full body', 'Цяло тяло'],
    ['legs', 'chest', 'back'],
  ],
  push: [
    ['Push', 'Бутане'],
    ['chest', 'shoulders', 'triceps'],
  ],
  pull: [
    ['Pull', 'Дърпане'],
    ['back', 'biceps'],
  ],
  chest: [muscle.chest, ['chest']],
  back: [muscle.back, ['back']],
  shoulders: [muscle.shoulders, ['shoulders']],
  legs: [muscle.legs, ['legs']],
  arms: [muscle.arms, ['biceps', 'triceps']],
  chestTriceps: [
    ['Chest + triceps', 'Гърди + трицепс'],
    ['chest', 'triceps'],
  ],
  backBiceps: [
    ['Back + biceps', 'Гръб + бицепс'],
    ['back', 'biceps'],
  ],
  shouldersLegs: [
    ['Shoulders + legs', 'Рамене + крака'],
    ['shoulders', 'legs'],
  ],
} as const

const movement = {
  chest: [
    ['Push-up', 'Лицева опора'],
    ['Dumbbell floor press', 'Лежанка с дъмбели от пода'],
    ['Band chest press', 'Изтласкване с ластик'],
    ['Incline push-up', 'Лицева опора под наклон'],
    ['Chest press', 'Изтласкване на машина'],
  ],
  back: [
    ['Prone pull-down', 'Придърпване от лег'],
    ['Dumbbell row', 'Гребане с дъмбел'],
    ['Band row', 'Гребане с ластик'],
    ['Reverse snow angel', 'Обратен снежен ангел'],
    ['Seated cable row', 'Гребане на скрипец'],
  ],
  biceps: [
    ['Self-resisted curl', 'Сгъване със собствено съпротивление'],
    ['Dumbbell curl', 'Сгъване с дъмбели'],
    ['Band curl', 'Сгъване с ластик'],
    ['Isometric curl', 'Изометрично сгъване'],
    ['Cable curl', 'Сгъване на скрипец'],
  ],
  triceps: [
    ['Diamond push-up', 'Диамантена лицева опора'],
    ['Dumbbell triceps extension', 'Разгъване за трицепс с дъмбел'],
    ['Band triceps extension', 'Разгъване за трицепс с ластик'],
    ['Close-grip push-up', 'Лицева опора с тесен хват'],
    ['Cable pushdown', 'Разгъване за трицепс на скрипец'],
  ],
  shoulders: [
    ['Pike push-up', 'Лицева опора с повдигнат таз'],
    ['Dumbbell shoulder press', 'Раменна преса с дъмбели'],
    ['Band shoulder press', 'Раменна преса с ластик'],
    ['Shoulder tap', 'Докосване на раменете'],
    ['Machine shoulder press', 'Раменна преса на машина'],
  ],
  legs: [
    ['Bodyweight squat', 'Клек със собствено тегло'],
    ['Goblet squat', 'Гоблет клек'],
    ['Band squat', 'Клек с ластик'],
    ['Reverse lunge', 'Напад назад'],
    ['Barbell squat', 'Клек с щанга'],
  ],
}

const gearBySlot: ReadonlyArray<keyof typeof equipment> = [
  'body',
  'dumbbell',
  'band',
  'body',
]
const gymGear: Record<keyof typeof movement, keyof typeof equipment> = {
  chest: 'machine',
  back: 'cable',
  biceps: 'cable',
  triceps: 'cable',
  shoulders: 'machine',
  legs: 'rack',
}

const variants = [
  ['Strength basics', 'Основи на силата'],
  ['Free-weight session', 'Тренировка със свободни тежести'],
  ['Bodyweight session', 'Тренировка със собствено тегло'],
]
const plans = {
  gym: [
    [4, 1, 3],
    [1, 3, 0],
    [0, 3],
  ],
  home: [
    [2, 1, 3],
    [1, 0, 3],
    [0, 3],
  ],
}
export const planNames = {
  gym: variants,
  home: [['Home strength', 'Силова тренировка у дома'], ...variants.slice(1)],
}

export type Language = 'en' | 'bg'
export type Focus = keyof typeof focuses
export type Setting = keyof typeof plans
export type Workout = 0 | 1 | 2
export type WorkoutExercise = { group: keyof typeof movement; slot: number }

export const workoutIndexes: readonly Workout[] = [0, 1, 2]

export function localize(
  values: readonly string[],
  language: Language
): string {
  return values[language === 'bg' ? 1 : 0]
}

export function exercisesFor(
  focus: Focus,
  setting: Setting,
  workout: Workout
): WorkoutExercise[] {
  const groups = focuses[focus][1]
  const slots = plans[setting][workout]
  return Array.from(
    { length: Math.max(groups.length, slots.length) },
    (_, index) => ({
      group: groups[index % groups.length],
      slot: slots[index % slots.length],
    })
  )
}

export function equipmentFor({
  group,
  slot,
}: WorkoutExercise): keyof typeof equipment {
  return slot === gearBySlot.length ? gymGear[group] : gearBySlot[slot]
}

export function exerciseName(
  { group, slot }: WorkoutExercise,
  language: Language
): string {
  return localize(movement[group][slot], language)
}

export function replacementOptions(
  exercise: WorkoutExercise,
  setting: Setting
): WorkoutExercise[] {
  const count =
    setting === 'home' ? gearBySlot.length : movement[exercise.group].length
  return Array.from({ length: count }, (_, slot) => ({
    group: exercise.group,
    slot,
  })).filter(({ slot }) => slot !== exercise.slot)
}

export function equipmentSummary(
  exercises: WorkoutExercise[],
  language: Language
): string {
  const required = [...new Set(exercises.map(equipmentFor))].filter(
    (item) => item !== 'body'
  )
  return (required.length ? required : ['body' as const])
    .map((item) => localize(equipment[item], language))
    .join(' · ')
}
