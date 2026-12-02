# Workout design workflow

Review the mobile screens and edit theme values in the Workout foundations
variable collection. Both palettes share one accent variable.
[Workout design in Figma](https://www.figma.com/design/YYMbYuo4J39kBPsdSjaDgm?node-id=3-2)

## UI kit

| Draft element                                                  | Implementation                                                             |
| -------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Theme and language controls, Back, Replace, Save               | Existing Button variants, styled with the design tokens                    |
| Headings, labels, and captions                                 | Existing Text, extended with semantic headings and a title size            |
| Exercise details and replacement panel                         | Existing Modal with translated controls                                    |
| Training focus, Gym or Home, workout choices, and replacements | New ChoiceCard with compact, captioned, and disabled examples in Storybook |
| Workout list, settings header, and exercise image placeholder  | Workout-specific layouts composed from the UI kit                          |

The kit also has Avatar, ConfirmDialog, IconButton, Select, Skeleton, and Textarea.

## Bring Figma theme changes into code

1. Make the design change in the Figma variables collection. Keep the token
   names stable so screens and app styles retain their bindings.
2. In Figma Variables, export the **Value** mode from **Workout foundations**.
3. Run `pnpm tokens:sync /path/to/figma-export.json`. This updates the shared
   token JSON and regenerates the CSS used by the app and Storybook.
4. Review the token diff in a pull request. CI runs `pnpm tokens:check` to
   catch generated CSS that differs from the checked-in tokens.

The export step is manual on Starter. Figma’s Variables REST API requires
Enterprise for an unattended pull from CI. The same import works with either
palette, spacing, sizing, radii, and typography.
[Figma Variables API requirements](https://developers.figma.com/docs/rest-api/variables/)

Use the shared tokens for new UI. A component should refer to a semantic color
or measurement token instead of repeating the value.
