# Repository Guidelines

## Global Requirements (Always Followed)
- Language: TypeScript.
- Runtime and package manager: Bun.
- Frontend framework: React with Next.js.
- Backend: Convex.
- UI components: shadcn/ui (optional, use when it improves delivery speed or consistency).
- Canonical reusable guidance file: `AGENTS.md` (this file).
- Detailed dated logs file: `agent-logs.md`.

## Session Start Protocol
- Every session starts by reviewing `AGENTS.md` before making changes.
- Use this file as the source of truth for structure, process, and reusable fixes.
- Review `agent-logs.md` for dated incident history when debugging or triaging errors.

## Skill Routing
- For all frontend UI/styling work on route design pages (`/1`, `/2`, `/3`, `/4`, `/5`), use the `frontend-design` skill.

## Product Context
- Navigation model: Discover, Evaluation, Portfolio, Tasks, Reports, Settings.
- Primary users: UK property investors and asset managers.
- UX priorities: clarity, accessibility, speed, and confidence in decision-making.
- Convex responsibilities: persistence, auth, user data, background AI tasks, and notifications.

## Project Structure and Module Organization
Current top-level directories:
- `apps/` workspace applications.
- `apps/web/` Next.js frontend app.
- `convex/` backend schema and Convex functions.
- `src/shared/` shared TypeScript contracts across frontend/backend.
- `tests/` cross-project test setup, E2E tests, and fixtures.
- `.github/workflows/` CI pipelines.

Conventions:
- Keep frontend modules in `apps/web/src/modules/<domain>/`.
- Keep App Router entries in `apps/web/src/app/`.
- Keep Convex logic near handlers (`convex/*.ts`) with pure helpers for unit testing.

## Build, Test, and Development Commands
Root scripts:
- `bun run dev` runs web + Convex local development together.
- `bun run dev:web` runs Next.js only.
- `bun run dev:convex` runs Convex dev only.
- `bun run build:web` builds the frontend app.
- `bun run e2e:serve` runs production web server for Playwright.
- `bun run typecheck` runs no-emit TypeScript checks for web, Convex, and tests.
- `bun run lint` runs frontend linting.
- `bun run test:unit` runs Vitest unit/component/backend tests.
- `bun run test:e2e` runs Playwright E2E.
- `bun run test` runs unit + E2E suites.
- `bun run coverage` runs Vitest coverage reporting.
- `bun run convex:codegen` refreshes Convex generated types.

## Coding Style and Naming Conventions
- Use strict TypeScript and idiomatic React hooks.
- Use Tailwind CSS for styling.
- Prefer lowercase, descriptive file names.
- Keep components composable with predictable prop/state flow.
- Favor pure helper functions for business logic that needs high test coverage.

## Testing Guidelines
Frameworks:
- Unit/component/backend: Vitest.
- React components: Testing Library + `@testing-library/jest-dom`.
- E2E: Playwright.

Naming:
- Unit/component/backend tests: `*.test.ts` or `*.test.tsx` near tested modules.
- E2E tests: `tests/e2e/*.spec.ts`.

Coverage defaults:
- Provider: `v8`.
- Reporters: `text`, `html`, `lcov`.
- Target inputs: `apps/web/src/**/*` and `convex/**/*`.

E2E data policy:
- Default mode is stubbed backend responses for deterministic CI.
- Stub data lives in `tests/fixtures/`.

## Interface and Data Conventions
- Real-time financial updates should flow from Convex queries to frontend metrics.
- Editable economics must provide immediate recalculation feedback.
- AI-generated insights must expose assumptions and allow user edits before save.
- Shared contracts for pulse data and assumptions belong in `src/shared/`.

## Security and Configuration Tips
Required environment variables:
- `NEXT_PUBLIC_CONVEX_URL`
- `CONVEX_DEPLOYMENT`
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `CLERK_JWT_ISSUER_DOMAIN`
- `NEXT_PUBLIC_POSTHOG_KEY`
- `NEXT_PUBLIC_POSTHOG_HOST`
- `POSTHOG_PERSONAL_API_KEY`
- `NEXT_PUBLIC_SENTRY_DSN`
- `SENTRY_AUTH_TOKEN`
- `SENTRY_ORG`
- `SENTRY_PROJECT`
- `SENTRY_ENVIRONMENT`

Use `/.env.example` and `apps/web/.env.example` as templates. Never commit secrets.

## Infra Baseline
- Authentication: Clerk with public marketing and protected `/app` + `/api/app/*` surfaces.
- Analytics + flags: PostHog (EU host default) with consent-gated client capture and server bootstrapped flags.
- Monitoring: Sentry for Next.js client/server/edge runtime error visibility.

## Error Handling and Agent Learning
When an error or unexpected behavior occurs:
1. Identify the root cause.
2. Apply a fix or mitigation.
3. Immediately add a dated incident entry to `agent-logs.md` with:
- Error Summary
- Cause
- Resolution
- Prevention or Reuse Guidance
4. If the incident produces a reusable cross-session rule, update **Generalized Learnings** below.

## End-of-Session Protocol
At the end of each development session:
1. Review and refine `AGENTS.md`.
2. Remove duplication and improve clarity.
3. Consolidate related small issues into reusable categories.
4. Append a short dated session entry to `agent-logs.md`.

## Generalized Learnings
- Use non-login shells for routine automation in restricted environments (`login=false`) to avoid shell startup side effects.
- In constrained environments, set project-local writable temp/cache paths before running Bun operations (`TMPDIR`, `BUN_INSTALL_CACHE_DIR`).
- If network access is restricted, continue implementation offline and explicitly call out deferred install/test verification.
- Standardize Bun workspace scripts to `bun run --cwd <workspace> <script>`.
- Keep `dev:convex` interactive by default; use a dedicated non-interactive fallback only for restricted-network edge cases.
- For workspace app aliases, set app-local `compilerOptions.baseUrl` when using app-local path aliases.
- Keep Next.js and `eslint-config-next` versions aligned; use ESLint CLI rather than deprecated lint wrappers.
- Include test-runner ambient types in app tsconfig when tests are colocated under app source.
- Keep root Node typings available when root typechecks include backend/test projects.
- Prefer local/bundled fonts over remote font fetching in environments that may block outbound requests.
- After dependency changes, refresh dependency state before relying on Vitest startup behavior.

## Log Reference
- Detailed incident history and session-level change logs are maintained in `agent-logs.md`.
- During development, review `agent-logs.md` for recurring errors and prior mitigations before introducing new fixes.
