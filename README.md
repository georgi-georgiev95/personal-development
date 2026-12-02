# Personal Development

React and TypeScript app for a mobile-first gym workout experience. The root
route opens the guest workout draft. Firebase login and registration are
available at `/login` and `/register`.

The [guest workout user stories](docs/guest-user-stories.md) capture the
product decisions and acceptance criteria for the guest stage.

## Design and implementation

Review the [guest workout design draft](prototypes/workout-design/README.md)
before implementing the screens. Once the design is approved, compare its
recurring patterns with the existing UI kit and implement the reusable pieces
first. Build the production screens from those components.

Keep light and dark colors in one Figma variable collection. In the app, put
literal colors, spacing, padding, sizing, radii, and typography values in the
shared design tokens. Components reference those tokens so one edit can
change the app consistently.

See the [design workflow](docs/design-workflow.md) for the UI kit inventory
and Figma variable sync steps.

## Development

Use Node 22+ and pnpm 10+. Install with `pnpm install --frozen-lockfile`, then
start Vite with `pnpm dev` or the UI kit with `pnpm storybook`.

See the [Firebase emulator guide](docs/firebase-emulators.md) for local
authentication and the [architecture guide](docs/architecture.md) for project
structure and hosting.

## Quality checks

Run the pre-PR checks in order.

```sh
pnpm lint
pnpm typecheck
pnpm format
pnpm coverage
pnpm build
pnpm perf
```

Vitest enforces 100% coverage for business logic and shared utilities. See
[TESTING.md](TESTING.md) for the coverage scope. The Worker has separate
[local checks](docs/cloudflare-worker.md).

## Custom Agent Skills

Project-specific Codex skills live in [`.agents/skills/`](.agents/skills/). They
extend the agent with repeatable workflows and can grow as the project evolves.

| Skill                        | Purpose                                                                                                                                        | Use when                                                                                              |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `$github-ticket`             | Creates a GitHub issue with the next sequential `[PD-X]` title and a `Goal:` description.                                                      | A new numbered project ticket is needed.                                                              |
| `$start-ticket`              | Fetches a `PD-N` GitHub ticket, syncs `main`, and creates a typed `feature/` or `bugfix/` branch from its label.                               | Starting implementation work on an existing ticket.                                                   |
| `$tdd`                       | Enforces the RED → GREEN → REFACTOR workflow for business logic and utility changes.                                                           | Implementing or fixing covered logic with test-driven development.                                    |
| `$ui-kit`                    | Scaffolds a reusable UI-kit component with Linaria styles, stories, tests, and exports.                                                        | Adding a new component under `src/shared/ui-kit/`.                                                    |
| `$code-review`               | Reviews changes against project standards, the requested specification, and unnecessary complexity, producing actionable findings.             | Reviewing a ticket, diff, branch, or working-tree change.                                             |
| `$ponytail`                  | Applies a minimal, YAGNI-first approach to coding tasks with configurable intensity.                                                           | Simplifying, refactoring, reviewing, or implementing code with the shortest working solution.         |
| `$add-new-skill`             | Creates a project skill under `.agents/skills/` and registers it in this README.                                                               | Adding or importing a new custom agent skill.                                                         |
| `$to-spec`                   | Turns an approved idea or conversation into an implementation-ready specification with scope, behavior, constraints, and acceptance criteria.  | An idea or approved request needs to be made clear before implementation.                             |
| `$to-tickets`                | Decomposes a specification or plan into small, dependency-ordered implementation tickets with explicit blocking relationships.                 | A specification or plan needs to be split into independently implementable work.                      |
| `$domain-modeling`           | Defines shared domain vocabulary, challenges ambiguous concepts and edge cases, and records important decisions in a glossary or ADR.          | A feature or system needs clearer business concepts, rules, or terminology before implementation.     |
| `$codifying-standards`       | Turns repeated review findings into one canonical repository rule, keeping conventions discoverable without duplicating them across documents. | Review feedback or team decisions reveal a convention that should become durable repository guidance. |
| `$handoff`                   | Records task state, decisions, files, validation, blockers, and next steps so another agent or future session can continue safely.             | Work is being paused, transferred, or resumed and the current context needs to be preserved.          |
| `$prototype`                 | Builds a focused, disposable prototype and records the evidence and decision without prematurely making it production code.                    | Answering a UI, state-model, architecture, or technical-feasibility question.                         |
| `$codebase-design`           | Improves module boundaries and interfaces so behavior is hidden behind small, testable APIs.                                                   | Designing or refactoring code structure, dependencies, or seams between modules.                      |
| `$diagnosing-bugs`           | Uses an evidence-first workflow to reproduce bugs and performance regressions, identify root causes, and verify minimal fixes.                 | Investigating unexpected behavior, failing checks, or regressions.                                    |
| `$resolving-merge-conflicts` | Resolves Git merge or rebase conflicts using commit history and original intent, then verifies the resulting branch.                           | A merge, rebase, or cherry-pick has conflicts that need deliberate resolution.                        |
| `$pr-to-main`                | Runs the complete pre-PR gate and creates a pull request from the current branch to `main`.                                                    | Opening a validated PR for the current branch.                                                        |

When adding a skill, create a directory under `.agents/skills/` with a
`SKILL.md` file and add it to this table with its purpose and usage guidance.

## Guidelines

- Put feature-specific code inside `src/features/<feature-name>/`.
- Put business entities inside `src/entities/<entity-name>/`.
- Put reusable app-wide code inside `src/shared/`.
- Keep routing in `src/app/routes.tsx`.
- Prefer `@/*` imports over long relative paths.
- No inline styles — use `.styles.ts` files with `@linaria/react`.
- Strong typing everywhere — no `any`.
- Heavy dependencies must not enter the initial chunk — lazy-load them and
  verify with `pnpm build && pnpm perf`.
