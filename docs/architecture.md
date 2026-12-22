# Architecture and hosting

The app is a React and TypeScript SPA built with Vite, React Router, and
Linaria. Firebase Hosting serves `dist/` and rewrites client routes to
`index.html`. Firebase Auth handles registration, login, and session state.
Firestore stores user profiles with access limited to the account owner.

## Source structure

| Directory                 | Responsibility                                          |
| ------------------------- | ------------------------------------------------------- |
| `src/app/`                | App shell, routes, and top-level providers              |
| `src/widgets/`            | Composed UI such as navigation                          |
| `src/features/watchlist/` | Mock instruments, lookup and watchlist UI               |
| `src/features/auth/`      | Login, registration, auth state, and profile dialog     |
| `src/entities/user/`      | Firestore user profile service                          |
| `src/shared/`             | UI kit, Firebase configuration, styles, and utilities   |
| `worker/`                 | Firebase token verification, Groq client, and D1 quotas |

Lower layers are reusable by the layers above them. In particular,
`src/shared/` has no dependencies on product features or widgets.

Auth pages and the profile dialog load lazily. Firestore stays outside the
initial chunk. Run `pnpm build` and `pnpm perf` to verify the budgets.

See the [Firebase emulator guide](firebase-emulators.md) and
[Cloudflare Worker guide](cloudflare-worker.md) for local service setup.

The watchlist demo is local state only. It displays 3,000 illustrative equity symbols with virtualized continuous scrolling, not a live feed.
