# Agent Logs

Detailed, dated incident history and session-level changes live here.
Use this file for specific errors, root causes, fixes, and chronological change tracking.

## Incident Log

### Entry: 2026-02-07 - Shell startup cache warning
- Error Summary: `oh-my-posh` init script failed with permission denied when commands used login shell defaults.
- Cause: shell startup attempted to write cache files in a restricted location during sandboxed execution.
- Resolution: run shell commands with `login=false` for repo tasks unless login shell semantics are explicitly required.
- Prevention or Reuse Guidance: prefer non-login shell execution for automation inside restricted environments.

### Entry: 2026-02-07 - Bun tempdir AccessDenied
- Error Summary: `bun install` failed with `bun is unable to write files to tempdir: AccessDenied`.
- Cause: default Bun temp/cache paths were not writable under the active environment constraints.
- Resolution: set writable local temp/cache paths, for example `TMPDIR=/home/fatpunk/property/.tmp` and `BUN_INSTALL_CACHE_DIR=/home/fatpunk/property/.bun-cache`.
- Prevention or Reuse Guidance: in constrained environments, preconfigure project-local temp/cache directories before running Bun install commands.

### Entry: 2026-02-07 - Dependency downloads blocked
- Error Summary: dependency resolution failed with `ConnectionRefused` / `FailedToOpenSocket` for npm manifests.
- Cause: network access was unavailable in the execution environment.
- Resolution: scaffold and configure the project offline; defer installation and test execution until network-enabled environment is available.
- Prevention or Reuse Guidance: if network is restricted, still commit full config/code changes and clearly report which verification steps are pending.

### Entry: 2026-02-08 - Bun `--cwd` script syntax mismatch
- Error Summary: `bun run dev:web` printed Bun usage help instead of starting Next.js.
- Cause: scripts used `bun --cwd apps/web run dev`, which is not the reliable invocation form for current Bun behavior.
- Resolution: switched to `bun run --cwd apps/web <script>` for `dev:web`, `build:web`, `lint`, and `e2e:serve`.
- Prevention or Reuse Guidance: standardize workspace script calls to `bun run --cwd <workspace> <script>` and avoid mixed ordering.

### Entry: 2026-02-08 - Convex CLI startup broken by Sentry DNS in restricted networks
- Error Summary: `bun run dev:convex` failed with `Unexpected error when authorizing` and `getaddrinfo ENOTFOUND o1192621.ingest.sentry.io`.
- Cause: Convex CLI initializes Sentry; in some restricted DNS/network setups this host lookup fails and aborts startup.
- Resolution: keep default `dev:convex` interactive (`bunx convex dev --env-file .env.local`) and provide an opt-in fallback script `dev:convex:no-sentry` using `CI=1` for restricted networks.
- Prevention or Reuse Guidance: use `dev:convex:no-sentry` only when Sentry DNS is blocked and login is already configured.

### Entry: 2026-02-08 - `CI=1` disables Convex interactive auth prompts
- Error Summary: Convex failed with `Cannot prompt for input in non-interactive terminals` when `CI=1` was used as the default dev script.
- Cause: Convex treats `CI=1` as non-interactive mode and refuses prompt-based login/config flows.
- Resolution: reverted `dev:convex` to interactive mode and kept `CI=1` as a separate fallback script.
- Prevention or Reuse Guidance: do not force `CI=1` in the primary local development script.

### Entry: 2026-02-08 - Next.js path alias resolved to wrong base directory
- Error Summary: build/runtime error `Module not found: Can't resolve '@/modules/discover/property-pulse-panel'` from `apps/web/src/app/page.tsx`.
- Cause: `apps/web/tsconfig.json` inherited `baseUrl` from root config (`.` at repo root), so `@/*` pointed at the wrong `src` folder.
- Resolution: set `compilerOptions.baseUrl` to `.` inside `apps/web/tsconfig.json` so `@/*` resolves to `apps/web/src/*`.
- Prevention or Reuse Guidance: in workspace apps, always define app-local `baseUrl` when using app-local path aliases.

### Entry: 2026-02-08 - Next.js version lag
- Error Summary: frontend app was pinned to Next.js `^15.2.0`, behind required `16.1.x`.
- Cause: initial scaffold used an older version baseline.
- Resolution: upgraded `next` and `eslint-config-next` to `^16.1.0`; switched lint script from deprecated `next lint` to ESLint CLI.
- Prevention or Reuse Guidance: keep framework package and companion tooling (`eslint-config-next`) on aligned major/minor versions.

### Entry: 2026-02-08 - Vitest matcher types missing from app TypeScript project
- Error Summary: `bun run typecheck` failed with `Property 'toBeVisible' does not exist on type 'Assertion<HTMLElement>'` in frontend test files.
- Cause: frontend tests live under `apps/web/src`, but `apps/web/tsconfig.json` did not include Vitest/jest-dom ambient types.
- Resolution: added `types: ["vitest/globals", "@testing-library/jest-dom"]` to `apps/web/tsconfig.json`.
- Prevention or Reuse Guidance: if tests are colocated in app source tree, include test-runner matcher types in that app's TypeScript config.

### Entry: 2026-02-08 - Root typecheck missing Node ambient types
- Error Summary: root `bun run typecheck` failed with `TS2688: Cannot find type definition file for 'node'`.
- Cause: Convex/tests tsconfigs require Node types, but `@types/node` was only present in app-level dependencies.
- Resolution: added `@types/node` to root devDependencies.
- Prevention or Reuse Guidance: if root TypeScript checks include backend/test projects, keep Node typings in root devDependencies.

### Entry: 2026-02-08 - Build failure from remote font fetching in restricted environments
- Error Summary: `next build` failed at webpack compile stage with no detailed file error after adding `next/font/google`.
- Cause: build environment could not fetch external Google Fonts assets during compile-time font optimization.
- Resolution: removed `next/font/google` usage in layout and switched to local-safe font stacks in CSS.
- Prevention or Reuse Guidance: avoid remote font loaders for environments that may have network restrictions; prefer local font stacks or bundled local fonts.

### Entry: 2026-02-08 - Dependency resolution blocked during infra package add
- Error Summary: install failed while adding Clerk/PostHog/Sentry packages with repeated `ConnectionRefused`/`FailedToOpenSocket` manifest errors.
- Cause: package registry connectivity unavailable in the execution environment.
- Resolution: committed integration code and dependency declarations; defer install/typecheck validation requiring new packages to a network-enabled environment.
- Prevention or Reuse Guidance: when adding infra packages in restricted environments, treat installation and package-type checks as deferred verification steps.

### Entry: 2026-02-08 - Vitest startup ESM/CJS mismatch
- Error Summary: `bun run test:unit` failed at startup with `Error [ERR_REQUIRE_ESM]` when loading `vite` through Vitest config.
- Cause: local package state has a Vitest/Vite module interop mismatch under current environment/runtime versions.
- Resolution: kept lint checks passing and flagged unit test execution as blocked until dependency graph is refreshed in a network-enabled environment.
- Prevention or Reuse Guidance: after dependency changes, refresh lockfile/install state before relying on Vitest startup in constrained environments.

## Session Changelog

### 2026-02-07
- Bootstrapped Bun workspace with `apps/web`, `convex`, shared contracts, tests, and CI workflow.
- Added Vitest + Testing Library + Playwright setup with coverage defaults and deterministic E2E stubs.
- Implemented five distinct route designs on `/1`, `/2`, `/3`, `/4`, and `/5`.
- Added frontend and backend example modules with corresponding tests.
- Added reusable environment issue fixes and prevention guidance to generalized project guidance.

### 2026-02-08
- Fixed `dev:web` startup command syntax for Bun workspace execution.
- Updated `dev:convex` to use explicit `.env.local` loading and added `dev:convex:no-sentry` fallback for restricted networks.
- Fixed workspace alias resolution by setting `apps/web` local `baseUrl` and resolved `@/modules/...` import failures.
- Upgraded frontend framework stack to Next.js `16.1.x` and aligned linting command with ESLint CLI.
- Fixed frontend test typechecking by adding Vitest and jest-dom types to `apps/web` TypeScript config.
- Fixed root TypeScript checks by adding Node ambient type dependency at workspace root.
- Archived the original `/1`-`/5` concepts under `/archive/1`-`/archive/5` and added redirect stubs from `/1`-`/5`.
- Replaced the homepage with a new dark-first marketing landing design inspired by relationship-centric SaaS styling.
- Added `/archive` index route for browsing archived concepts.
- Added Clerk auth scaffolding (provider, hosted auth routes, `/app` guard surface, `/api/app/me`, Next proxy matcher, Convex auth config, and identity-aware user profile module).
- Added PostHog analytics/flags foundation with consent-gated provider, persistent consent banner, server bootstrap utility, event taxonomy, and feature-flag helpers.
- Added Sentry monitoring scaffolding for Next.js client/server/edge plus global error capture and Next config wiring.
- Added infra-focused tests for consent parsing, feature-flag fallback resolution, protected-route matching, and updated E2E scenarios for consent + auth redirect behavior.

### 2026-02-09
- Split guidance and logs: kept reusable rules in `AGENTS.md` and moved dated incidents/session history into `agent-logs.md`.
- Updated error-handling and end-of-session workflow to log detailed incidents in `agent-logs.md` and only promote reusable learnings into `AGENTS.md`.
- Added `apps/web/.env.example` for Next.js runtime requirements and clarified root `/.env.example` ownership for root scripts vs app-level variables.
