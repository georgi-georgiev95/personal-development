# Guest workout user stories

## 1. Choose today's workout by training focus

As a guest, I want to pick what I’m training and whether I’m at the gym or at
home, so I can quickly choose a workout that suits both.

### Training focus

The starting choices include full body, push, and pull, alongside individual
muscle groups and ready-made pairs.

- **Individual groups** include chest, back, arms, shoulders, and legs.
- **Pairs** include chest and triceps, back and biceps, and shoulders and legs.

The named groups and pairs are examples for the first catalog.

### Acceptance criteria

- [ ] A signed-out visitor can open the app on a phone and pick a training
      focus directly from the starting screen.
- [ ] After picking a focus, the visitor chooses **Gym** or **Home**.
- [ ] The app shows exactly three distinct workouts that match the chosen
      focus and setting, in one compact list.
- [ ] The three choices are easy to scan by name. Choosing a workout opens
      its exercise list in workout order.
- [ ] The visitor can go back to change the focus or setting. The list
      reflects the new selection.
- [ ] Focus and setting labels, workout names, exercise names, and controls
      appear in Bulgarian or English according to the active language.

## 2. Replace an exercise

As a guest working out at the gym or at home, I want to replace an exercise
when the equipment it needs is missing or occupied, so I can keep training
the same muscles.

### Acceptance criteria

- [ ] Every exercise in a Gym or Home workout has a **Replace** action.
- [ ] The action shows three or four alternatives for the same primary
      muscle or muscle group that suit the selected setting. Each choice
      shows its name and required equipment, or indicates that it uses
      body weight only.
- [ ] When alternatives use different equipment, the list includes those
      options so the guest can work around a missing or occupied station.
- [ ] Choosing an alternative puts it in the same position in the current
      workout and keeps the remaining exercises in order. The guest can
      replace it again.
- [ ] Closing the list keeps the current exercise in place.
- [ ] Exercise names, equipment labels, and controls appear in Bulgarian
      or English according to the active language.

## 3. Save a workout to my device

As a guest, I want to save a copy of my current workout whenever I choose,
so I can refer to it later without signing in.

### Acceptance criteria

- [ ] A **Save workout** action is available from the workout view at any
      point, including before and after training.
- [ ] The action lets the guest save one file on their device. The guest can
      open it later outside the app, including while offline.
- [ ] The file contains the workout name, training focus, Gym or Home setting,
      date saved, and the complete exercise list in its current order,
      including any replacements.
- [ ] The file uses the active language and displays both Bulgarian and
      English text correctly.

**Proposed format:** A simple PDF that can include the whole workout even
when the exercise list spans more than one phone screen.

## 4. See how to do an exercise

As a guest, I want to see how to do an unfamiliar exercise, so I can follow
my workout with confidence.

### Acceptance criteria

- [ ] Tapping an exercise in the workout opens its details, including after
      an exercise swap.
- [ ] The details show an image of the exercise, the primary muscles it
      targets, any required equipment, and short step-by-step instructions.
- [ ] Closing the details returns the guest to the same place in the workout.

## 5. Switch between Bulgarian and English

As a guest, I want to switch between Bulgarian and English, so I can use
the app in the language I prefer.

### Acceptance criteria

- [ ] The guest can switch languages during workout selection or an active
      workout.
- [ ] Controls, workout and exercise names, equipment labels, and instructions
      update to the selected language while the guest stays on the current
      screen with the same workout and exercise swaps.
- [ ] The app remembers the selected language when the guest reopens it on
      the same device.

## 6. See what a workout needs before starting

As a guest, I want to see what equipment a workout needs before I start,
so I can choose a workout I can do with what’s available.

### Acceptance criteria

- [ ] Each of the three workout options has a short equipment summary that
      the guest can scan before choosing.
- [ ] The summary lists the required equipment without duplicates.
      Bodyweight-only workouts say so directly.

## 7. Resume a workout after an interruption

As a guest, I want to continue my workout where I left off after switching
apps or closing the app, so I can get back to training quickly.

### Acceptance criteria

- [ ] After switching away, such as to change music, returning to the app
      keeps the guest at the same workout screen and place in the workout.
- [ ] After closing and reopening the app on the same device, the guest can
      resume the workout at the last exercise they were viewing, or at the
      workout list position if they were viewing the list.
- [ ] The resumed workout keeps the selected Gym or Home setting, exercise
      order, and any replacements. The guest can resume without signing in.
