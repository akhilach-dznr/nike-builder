# Contributing

## Branches

- `main` is always releasable and is protected on GitHub.
- Do all work on short-lived branches cut from `main`, named `<type>/<short-description>`,
  e.g. `feat/user-login`, `fix/empty-name-crash`, `docs/setup-guide`.
- Open a pull request into `main`. CI must pass before merging. Prefer squash merges.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(optional scope): <summary in the imperative, under 72 chars>
```

Common types: `feat`, `fix`, `docs`, `test`, `refactor`, `chore`, `ci`, `build`.

Examples:

```
feat: add order summary endpoint
fix(greet): handle blank names
chore: bump vitest to 5.1
```

## Before you push

```bash
npm run check   # format check, lint, type-check, tests
npm run build
```
