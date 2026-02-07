# Repository Guidelines

## Global Requirements (Always Followed)
- Language: TypeScript.
- Runtime and package manager: Bun.
- Frontend framework: React with Next.js.
- Backend: Convex.
- UI components: shadcn/ui (optional, use when it improves delivery speed or consistency).

## Project Structure and Module Organization
This repository currently contains no tracked source files or directories. When you add code, keep a clear top-level layout, for example:
- `src/` for application or library code.
- `tests/` for automated tests.
- `assets/` for static files such as images or fixtures.

Document any new top-level directories in this file as they are introduced.

## Build, Test, and Development Commands
No build or test commands are defined yet. If you add a build system or package manager, document the primary commands here with a short explanation. Examples:
- `make build` to produce a release artifact.
- `npm test` to run the automated test suite.
- `./bin/dev` to start a local development server.

## Coding Style and Naming Conventions
No formatting or linting tools are configured. When adding code, prefer:
- Consistent indentation (choose 2 or 4 spaces and enforce it).
- Descriptive, lowercase file names (for example `user_profile.ts`).
- Clear module boundaries with names that reflect their domain.

If you introduce a formatter or linter (such as `prettier`, `eslint`, `black`, or `ruff`), add the exact command and any key rules here.

## Testing Guidelines
No testing framework is configured. When you add tests, specify:
- The framework in use (for example `pytest`, `jest`, or `go test`).
- Test file naming (for example `*_test.go` or `*.spec.ts`).
- How to run tests locally with a single command.

## Commit and Pull Request Guidelines
No commit history is available to infer conventions. Until guidelines are defined:
- Use concise, imperative commit messages (for example "Add user authentication").
- Keep pull requests focused, with a clear description of changes and rationale.
- Link related issues and include screenshots or logs when changes affect UI or behavior.

## Security and Configuration Tips
If you add configuration files or secrets handling, document:
- Required environment variables and where to set them.
- Local development defaults and any secure storage guidance.
