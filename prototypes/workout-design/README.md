# Guest workout design draft

Review the [editable Figma draft](https://www.figma.com/design/YYMbYuo4J39kBPsdSjaDgm?node-id=3-2)
for the light and dark guest flows. The file's Workout foundations collection
holds the draft variables.

Can a guest scan the options on a phone, choose a workout with available
equipment, and replace an exercise without losing their place?

Review the focus picker, Gym or Home choice, three equipment summaries, and
exercise replacement with the sample catalog. Check the same flow in light
and dark and in Bulgarian, where longer labels may wrap.

Run the existing Vite server and open
`/prototypes/workout-design/index.html`. This is a standalone design
prototype using sample content.

`src/shared/styles/workout-tokens.json` is the editable source for the prototype's colors and
measurements. It also uses Figma's supported DTCG import format. In a Figma
draft, open Variables, create one collection, and import the file once.
The collection contains Light and Dark color groups, shared color roles,
and number variables. Bind layers on the light and dark frames to the
corresponding roles. The shared accent is defined once for both palettes.

For screen import, capture the running local draft with Figma Code to Canvas.
Captured layers and variable bindings need to be reviewed in the Figma file.

The exercise imagery and instructions are placeholders. The draft's download
uses plain text to demonstrate saving the current workout and its swaps.
Keep this draft as a reference during design review.
