# Daywise Markets

Daywise Markets is a modular financial-market workspace for monitoring exchange
rates and equities. It is designed for people who need a clear, customizable view
of financial instruments, including small-business owners tracking currency
exposure and market movements.

The goal is to demonstrate the engineering challenges behind a professional
market platform: dense high-performance grids, streaming subscriptions,
real-time sorting, configurable widgets, and a consistent reusable design system.

## Current prototype

- Configurable workspaces with named tabs, resizable rectangular watchlist widgets,
  and browser-local layout persistence.
- Public FX and large equity watchlists (3,000 simulated instruments), private
  browser-local watchlists, instant symbol selection, and a mock chart.
- Virtualized rows, pinned symbol column, continuous scrolling, filtering, and
  sorting across the complete list.
- Light and dark themes, reusable UI Kit components, and Firebase authentication.
  Layout and watchlist settings are isolated by guest or signed-in user on the
  same browser.

Quotes are simulated; no live feed or trading execution is implemented.

## Product direction

1. **Workspace foundations:** refine the shared UI Kit and flexible grid, and
   allow users to configure watchlist columns.
2. **Live market data:** separate data sources, subscription services, ViewModels,
   and UI. Start with FX and equities using an appropriate market-data provider.
3. **Efficient subscriptions:** subscribe immediately to visible and nearby
   instruments, retain subscriptions briefly after they leave the viewport
   (approximately five seconds), and subscribe to all symbols while an active
   live sort requires continuously updated rankings. Keep rendering virtualized.
4. **Linked widgets:** add charts, option chains, positions, balances, and
   transactions, with shared instrument selection where appropriate.
5. **Account persistence:** synchronize workspace and watchlist preferences
   across devices.

The application uses React, TypeScript, Linaria, and Feature-Sliced Design.
Firebase provides authentication and hosting; GitHub Actions runs the quality
gate. See the [architecture guide](docs/architecture.md) for layer boundaries.

## Engineering approach

Daywise Markets is also a portfolio project demonstrating how to deliver and
review software with AI coding agents without giving up engineering discipline.

| Area                           | How it is demonstrated                                                                                                                                                                                     |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Software architecture**      | Feature-Sliced Design, clear feature and shared boundaries, reusable compound UI components, a themed design system, and an incremental path toward data sources, services and ViewModels.                 |
| **Agent-assisted development** | A repository-local, tool-agnostic [agent harness](harness/README.md) defines guardrails, project memory, context assembly, coding patterns and tools.                                                      |
| **Agent orchestration**        | The developer defines requirements and acceptance criteria; implementation and independent model-based review are delegated as separate stages. Findings are verified and resolved before human PR review. |
| **Custom skills**              | Repeatable workflows for ticket creation, specification, UI Kit scaffolding, TDD, simplification (Ponytail), code review, handoff and PR creation. See the skill catalog below.                            |
| **Quality and CI/CD**          | Automated lint, type checking, formatting, scoped 100% coverage, production build and performance budgets; browser verification for UI changes; GitHub Actions gates changes before merge.                 |
| **Frontend performance**       | Virtualized large tables, pinned columns, lazy-loaded features and an explicit initial-load budget.                                                                                                        |

Agent orchestration is part of the development workflow, not an AI trading
engine. The current application is a mock-data prototype; real market-data
subscriptions and further widget integrations are planned.

## Design and implementation

The [Daywise Markets Figma prototype](https://www.figma.com/design/jOmkt9PTGoUnyAB0iZi4wL?node-id=2-36)
is the visual reference. Build screens from the reusable [UI Kit](docs/daywise-ui-kit.md).
Both themes use shared semantic tokens in `src/shared/styles/daywise-theme.css`.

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
