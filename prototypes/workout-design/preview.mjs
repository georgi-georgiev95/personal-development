import tokens from '../../src/shared/styles/workout-tokens.json' with { type: 'json' }

const root = document.documentElement
const view = document.querySelector('#view')
const detail = document.querySelector('#detail')
const storageKey = 'workout-design-draft'

const initial = {
  language: 'en',
  theme: 'light',
  focus: null,
  setting: null,
  workout: null,
  exercises: [],
  overlay: null,
  exercise: 0,
  scroll: 0,
}
const state = { ...initial }
try {
  Object.assign(state, JSON.parse(localStorage.getItem(storageKey)))
} catch {
  // The draft also works with local storage disabled.
}

const copy = {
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
}

const equipment = {
  body: ['Bodyweight only', 'Само собствено тегло'],
  rack: ['Squat rack', 'Стойка за клек'],
  dumbbell: ['Dumbbells', 'Дъмбели'],
  band: ['Resistance band', 'Ластик'],
  machine: ['Machine', 'Машина'],
  cable: ['Cable machine', 'Скрипец'],
}

const muscle = {
  chest: ['Chest', 'Гърди'],
  back: ['Back', 'Гръб'],
  arms: ['Arms', 'Ръце'],
  biceps: ['Biceps', 'Бицепс'],
  triceps: ['Triceps', 'Трицепс'],
  shoulders: ['Shoulders', 'Рамене'],
  legs: ['Legs', 'Крака'],
}

const focuses = {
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
  ...Object.fromEntries(
    ['chest', 'back', 'shoulders', 'legs'].map((id) => [id, [muscle[id], [id]]])
  ),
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
}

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

const gearBySlot = ['body', 'dumbbell', 'band', 'body']
const gymGear = {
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
const planNames = {
  gym: variants,
  home: [['Home strength', 'Силова тренировка у дома'], ...variants.slice(1)],
}

function label(values) {
  return values[state.language === 'bg' ? 1 : 0]
}

function t(key) {
  return label(copy[key])
}

function store() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state))
  } catch {
    // The current view remains usable without local storage.
  }
}

function applyTokens(group, prefix = '') {
  for (const [name, token] of Object.entries(group)) {
    const key = prefix + name
    const value = token.$value
    if (value === undefined) {
      applyTokens(token, key + '-')
      continue
    }
    const cssValue =
      token.$type === 'color'
        ? '#' +
          value.components
            .map((channel) =>
              Math.round(channel * 255)
                .toString(16)
                .padStart(2, '0')
            )
            .join('')
        : token.$type === 'dimension'
          ? value.value + value.unit
          : value
    root.style.setProperty('--' + key, cssValue)
  }
}

function choice(title, attributes, caption = '') {
  return `<button class="choice" type="button" ${attributes}>
    <span class="choice-title">${title}</span>
    ${caption ? `<span class="choice-caption">${caption}</span>` : ''}
    <span class="chevron" aria-hidden="true">›</span>
  </button>`
}

function focusChoices(ids) {
  return ids
    .map((id) => choice(label(focuses[id][0]), `data-focus="${id}"`))
    .join('')
}

function buildWorkout(index) {
  const groups = focuses[state.focus][1]
  const slots = plans[state.setting][index]
  return Array.from(
    { length: Math.max(groups.length, slots.length) },
    (_, position) => ({
      group: groups[position % groups.length],
      slot: slots[position % slots.length],
    })
  )
}

function equipmentFor({ group, slot }) {
  return slot === gearBySlot.length ? gymGear[group] : gearBySlot[slot]
}

function equipmentSummary(exercises) {
  const unique = [...new Set(exercises.map(equipmentFor))]
  const tools = unique.filter((id) => id !== 'body')
  return (tools.length ? tools : unique)
    .map((id) => label(equipment[id]))
    .join(' · ')
}

function nameOf({ group, slot }) {
  return label(movement[group][slot])
}

function display() {
  root.lang = state.language
  root.dataset.theme = state.theme
  root.style.colorScheme = state.theme
  applyTokens(tokens.color.shared, 'color-')
  applyTokens(tokens.color[state.theme], 'color-')
  document.querySelector('#home').textContent = t('brand')
  const language = document.querySelector('#language')
  language.textContent = state.language === 'en' ? 'BG' : 'EN'
  language.setAttribute(
    'aria-label',
    state.language === 'en' ? 'Български' : 'English'
  )
  const themeToggle = document.querySelector('#theme')
  themeToggle.setAttribute(
    'aria-label',
    state.theme === 'light' ? t('dark') : t('light')
  )
  themeToggle.firstElementChild.dataset.themeIcon =
    state.theme === 'light' ? 'moon' : 'sun'
  const back = `<button type="button" class="back" data-action="back">‹ ${t('back')}</button>`
  if (!state.focus) {
    view.innerHTML = `<h1>${t('title')}</h1><p class="muted">${t('selectFocus')}</p>
      <div class="picker">${focusChoices(['full', 'push', 'pull'])}</div>
      <h2 class="section-title">${t('groups')}</h2>
      <div class="picker">${focusChoices(['chest', 'back', 'arms', 'shoulders', 'legs'])}</div>
      <h2 class="section-title">${t('combinations')}</h2>
      <div class="picker">${focusChoices(['chestTriceps', 'backBiceps', 'shouldersLegs'])}</div>`
  } else if (!state.setting) {
    view.innerHTML = `${back}<h1>${t('location')}</h1><p class="muted">${label(focuses[state.focus][0])}</p>
      <div class="stack">${choice(t('gym'), 'data-setting="gym"', t('gymHint'))}
      ${choice(t('home'), 'data-setting="home"', t('homeHint'))}</div>`
  } else if (state.workout === null) {
    view.innerHTML = `${back}<h1>${t('choices')}</h1>
      <p class="muted">${label(focuses[state.focus][0])} · ${t(state.setting)}</p>
      <div class="stack">${planNames[state.setting]
        .map((name, index) =>
          choice(
            label(name),
            `data-workout="${index}"`,
            equipmentSummary(buildWorkout(index))
          )
        )
        .join('')}</div>`
  } else {
    view.innerHTML = `${back}<h1>${label(planNames[state.setting][state.workout])}</h1>
      <p class="muted">${label(focuses[state.focus][0])} · ${t(state.setting)}</p>
      <h2 class="section-title">${t('exercises')}</h2>
      <div class="stack">${state.exercises
        .map(
          (exercise, index) =>
            `<div class="row"><button class="exercise-name" type="button" data-details="${index}">
          ${nameOf(exercise)}<small>${label(equipment[equipmentFor(exercise)])}</small>
        </button><button class="secondary" type="button" data-replace="${index}"
          aria-label="${t('replace')} · ${nameOf(exercise)}">${t('replace')}</button></div>`
        )
        .join('')}</div>
      <div class="actions"><button type="button" class="primary" data-action="save">${t('save')}</button>
      <p class="status muted" role="status"></p></div>`
  }
  showOverlay()
}

function showOverlay() {
  if (!state.overlay) return
  const exercise = state.exercises[state.exercise]
  const heading =
    state.overlay === 'replace' ? t('alternatives') : nameOf(exercise)
  const close = `<button type="button" class="secondary" data-action="close">${t('close')}</button>`
  detail.innerHTML = `<div class="dialog-head"><h2 id="detail-title">${heading}</h2>${close}</div>`
  detail.setAttribute('aria-labelledby', 'detail-title')
  if (state.overlay === 'replace') {
    const count = state.setting === 'gym' ? 5 : 4
    const alternatives = Array.from({ length: count }, (_, slot) => ({
      group: exercise.group,
      slot,
    })).filter(({ slot }) => slot !== exercise.slot)
    detail.insertAdjacentHTML(
      'beforeend',
      `<p class="muted">${nameOf(exercise)} · ${label(muscle[exercise.group])}</p>
      <div class="stack">${alternatives
        .map((alternative) =>
          choice(
            nameOf(alternative),
            `data-swap="${alternative.slot}"`,
            label(equipment[equipmentFor(alternative)])
          )
        )
        .join('')}</div>`
    )
  } else {
    detail.insertAdjacentHTML(
      'beforeend',
      `<div class="figure">${t('exerciseImage')}</div>
      <p><strong>${t('target')}</strong> · ${label(muscle[exercise.group])}</p>
      <p><strong>${t('equipment')}</strong> · ${label(equipment[equipmentFor(exercise)])}</p>
      <h2 class="section-title">${t('instruction')}</h2>
      <ol><li>${label(['Set up for the movement.', 'Подготви се за движението.'])}</li>
      <li>${label(['Perform the movement with control.', 'Изпълни движението контролирано.'])}</li></ol>`
    )
  }
  if (!detail.open) detail.showModal()
}

function resetSelection() {
  Object.assign(state, {
    ...initial,
    language: state.language,
    theme: state.theme,
  })
}

function saveWorkout() {
  const date = new Intl.DateTimeFormat(state.language).format(new Date())
  const name = label(planNames[state.setting][state.workout])
  const file = new Blob(
    [
      `${name}\n${label(focuses[state.focus][0])} · ${t(state.setting)}\n${t('savedOn')} ${date}\n\n`,
      state.exercises
        .map((exercise, index) => `${index + 1}. ${nameOf(exercise)}`)
        .join('\n'),
    ],
    { type: 'text/plain;charset=utf-8' }
  )
  const link = document.createElement('a')
  link.download = name + '.txt'
  link.href = URL.createObjectURL(file)
  link.click()
  URL.revokeObjectURL(link.href)
  document.querySelector('[role="status"]').textContent = t('saved')
}

function closeOverlay() {
  state.overlay = null
  detail.close()
  store()
}

document.body.addEventListener('click', (event) => {
  const button = event.target.closest('button')
  if (!button) return
  const data = button.dataset
  if (data.action === 'save') return saveWorkout()
  if (data.action === 'close') return closeOverlay()
  if (button.id === 'language')
    state.language = state.language === 'en' ? 'bg' : 'en'
  else if (button.id === 'theme')
    state.theme = state.theme === 'light' ? 'dark' : 'light'
  else if (button.id === 'home') resetSelection()
  else if (data.focus) state.focus = data.focus
  else if (data.setting) state.setting = data.setting
  else if (data.workout !== undefined) {
    state.workout = Number(data.workout)
    state.exercises = buildWorkout(state.workout)
  } else if (data.details !== undefined || data.replace !== undefined) {
    state.exercise = Number(data.details ?? data.replace)
    state.overlay = data.details !== undefined ? 'details' : 'replace'
    store()
    return showOverlay()
  } else if (data.swap !== undefined) {
    state.exercises[state.exercise].slot = Number(data.swap)
    closeOverlay()
  } else if (data.action === 'back') {
    if (state.workout !== null) state.workout = null
    else if (state.setting) state.setting = null
    else state.focus = null
  }
  const changedScreen =
    button.id === 'home' ||
    data.focus ||
    data.setting ||
    data.workout !== undefined ||
    data.action === 'back'
  if (changedScreen) state.scroll = 0
  store()
  display()
  if (changedScreen) window.scrollTo(0, 0)
  if (data.swap !== undefined) {
    view
      .querySelector(`[data-replace="${state.exercise}"]`)
      .focus({ preventScroll: true })
  }
})
detail.addEventListener('cancel', closeOverlay)
window.addEventListener(
  'scroll',
  () => {
    state.scroll = window.scrollY
    store()
  },
  { passive: true }
)

const { color, ...measurements } = tokens
applyTokens(measurements)
display()
window.scrollTo(0, state.scroll)
