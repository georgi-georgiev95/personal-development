# Daywise design workflow

1. Review the [Figma prototype](https://www.figma.com/design/jOmkt9PTGoUnyAB0iZi4wL?node-id=2-36).
2. Compose from existing UI Kit components; add reusable elements as necessary.
3. Edit shared semantic theme tokens in `src/shared/styles/daywise-theme.css`.
4. Run `pnpm tokens:check`, then review both Storybook themes and the app.

See [UI Kit](daywise-ui-kit.md) for the compound component APIs.
The themes share token names; no automatic Figma sync is assumed.
