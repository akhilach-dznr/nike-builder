# Setup guide: empty folder to GitHub

This guide takes the project from an empty folder open in VS Code to a published,
version-controlled repository on GitHub. Run every command from the root of that folder
(the VS Code integrated terminal opens there by default). Nothing here creates a nested
project directory.

## Assumptions

Change any of these before you start. Each one is isolated to a few files, listed in brackets.

| Area              | Default                                     | Swap by editing                          |
| ----------------- | ------------------------------------------- | ---------------------------------------- |
| Language          | TypeScript (strict)                         | `tsconfig*.json`, `src/`, `tests/`       |
| Runtime           | Node.js 24 LTS, ES modules                  | `.nvmrc`, `package.json` `engines`       |
| Package manager   | npm (lockfile committed)                    | `package.json` scripts, CI `npm ci` step |
| Linter            | ESLint 10 (flat config) + typescript-eslint | `eslint.config.js`                       |
| Formatter         | Prettier                                    | `.prettierrc.json`                       |
| Tests             | Vitest                                      | `vitest.config.ts`, `tests/`             |
| Build             | `tsc` to `dist/`                            | `tsconfig.build.json`                    |
| Project shape     | Single package, web server on localhost     | `src/index.ts`                           |
| Default branch    | `main`                                      | Step 3                                   |
| Commit convention | Conventional Commits                        | `CONTRIBUTING.md`                        |
| CI                | GitHub Actions, one job                     | `.github/workflows/ci.yml`               |
| License           | Placeholder, not yet chosen                 | `LICENSE`, `package.json` `license`      |
| Project name      | `nike-builder` (from the folder name)       | `package.json` `name`, `README.md`       |

### About `reference.html`

This guide is meant to follow `reference.html` wherever it specifies stack, tooling,
structure, naming, or workflow. **It has not been applied yet**, because the shared link
could not be opened (access denied). Every default above is therefore a generic choice. When
you have `reference.html`, check it against the table. Wherever they differ, the reference
wins: update the files in the right-hand column and record the change here.

Steps most likely to change because of the reference are marked **[ref]**.

---

## 1. Local environment and VS Code

**Install the runtime and tools.** Node 24 runs the project, Git handles version control, and
the GitHub CLI (`gh`) creates the remote from the terminal (optional; the web UI also works).

```bash
# macOS with Homebrew
brew install node@24 git gh
# or, to manage several Node versions, use nvm:
nvm install 24 && nvm use 24

node -v   # v24.x
git --version
gh --version
```

Why: pinning the major version (`.nvmrc` holds `24`) means everyone, including CI, runs the
same runtime.

**Install the recommended VS Code extensions.** When you open the folder, VS Code prompts you
to install them from `.vscode/extensions.json`. To install them manually:

```bash
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension vitest.explorer
```

Why: ESLint and Prettier flag and fix problems as you type. Vitest Explorer runs tests from
the sidebar.

**Workspace settings** (`.vscode/settings.json`) are committed so the whole team behaves the
same way: Prettier formats on save, ESLint fixes on save, files use LF line endings with a
trailing newline, and VS Code uses the project's own TypeScript version rather than its
bundled one. The first time you open a `.ts` file, accept the prompt to "Use Workspace
Version" of TypeScript.

## 2. Project initialization **[ref]**

**Create the manifest and install tooling.**

```bash
npm init -y
npm pkg set name=nike-builder type=module private=true engines.node=">=24"
npm install -D typescript @types/node@24 eslint @eslint/js typescript-eslint \
  eslint-config-prettier prettier vitest
echo 24 > .nvmrc
```

Why: `package.json` defines the project and its scripts. `package-lock.json` pins exact
dependency versions so installs are reproducible. Everything is a dev dependency because the
starter app has no runtime dependencies.

**Folder structure.**

```
.
├── .github/workflows/ci.yml   CI pipeline
├── .vscode/                   shared editor settings and extensions
├── docs/SETUP.md              this guide
├── src/
│   ├── index.ts               entry point, starts the server on port 3000
│   ├── server.ts              HTTP routes: / and /api/greet
│   └── greet.ts               example module (replace)
├── public/index.html          the web page (edit and refresh to see changes)
├── tests/                     greet and server tests (replace)
├── eslint.config.js
├── .prettierrc.json / .prettierignore
├── tsconfig.json              type-checking (src + tests), no output
├── tsconfig.build.json        build (src only) to dist/
├── vitest.config.ts
├── package.json / package-lock.json / .nvmrc
├── README.md / CONTRIBUTING.md / LICENSE
└── .gitignore
```

Why two tsconfigs: the editor and `npm run typecheck` see tests too, while `npm run build`
compiles only `src/`, so test files never end up in `dist/`.

Source files import each other with `.ts` extensions (`import { greet } from './greet.ts'`).
Node 24 runs TypeScript directly for `npm run dev`, and `tsc` rewrites the extensions to
`.js` when building. No extra runner such as `ts-node` or `tsx` is needed.

## 3. Git workflow

**Initialize the repository on `main`.**

```bash
git init -b main
git config user.name  "Your Name"        # once per machine, add --global if needed
git config user.email "you@example.com"
```

**`.gitignore`** excludes `node_modules/`, `dist/`, `coverage/`, logs, `.env*` files (except
`.env.example`), OS files, and personal VS Code files, while keeping the shared
`.vscode/settings.json` and `extensions.json`. Why: only source and config belong in Git.
Build output can be regenerated and secrets must never be committed.

**Branching.** `main` is always releasable. Do each piece of work on a short-lived branch
(`feat/...`, `fix/...`, `docs/...`) and merge it with a pull request once CI passes.

**Commits.** Use Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, ...). Why: the
history stays readable, and changelogs and version bumps can be automated later. Details are
in `CONTRIBUTING.md`.

## 4. GitHub connection

**Option A: GitHub CLI** (creates the repo and links it in one step):

```bash
gh auth login                               # once per machine
gh repo create nike-builder --private --source=. --remote=origin
```

**Option B: web UI.** Create an **empty** repository at <https://github.com/new>. Do not add
a README, .gitignore, or license, because they would conflict with the local ones. Then run:

```bash
git remote add origin git@github.com:<your-user-or-org>/nike-builder.git
# or https://github.com/<your-user-or-org>/nike-builder.git
```

Check it with `git remote -v`. Why: `origin` is the remote that `git push` and `git pull`
use by default.

## 5. Documentation

- `README.md`: what the project is, requirements, how to run it, a scripts table, and the
  folder layout. Fill in the `TODO` description.
- `CONTRIBUTING.md`: branch naming, the commit convention, and the pre-push checklist.
- `LICENSE`: a placeholder ("all rights reserved") until you choose a license. Before making
  the repo public, choose one at <https://choosealicense.com>, paste its text into the file,
  and set `npm pkg set license=MIT` (or whichever you chose).
- `docs/`: longer documentation, starting with this guide.

Why: a new contributor should be able to clone the repo and get it running from the README
alone.

## 6. Quality tooling

| Tool       | Config             | Catches                                                                                |
| ---------- | ------------------ | -------------------------------------------------------------------------------------- |
| TypeScript | `tsconfig.json`    | type errors (strict, plus unchecked indexing)                                          |
| ESLint     | `eslint.config.js` | bugs and bad patterns (JS + TS recommended)                                            |
| Prettier   | `.prettierrc.json` | formatting drift (`eslint-config-prettier` turns off ESLint rules that would conflict) |
| Vitest     | `vitest.config.ts` | behaviour regressions (`tests/**/*.test.ts`)                                           |

`npm run check` runs all four in order. It is the same gate CI runs, so a clean local
`check` means a green build.

## 7. Local commands

```bash
npm install            # install dependencies (use `npm ci` for a clean, lockfile-exact install)
npm run dev            # serve http://localhost:3000 from source, restarting on change
npm test               # run tests once (`npm run test:watch` to keep watching)
npm run lint           # lint (`npm run lint:fix` to auto-fix)
npm run format         # format all files
npm run typecheck      # type-check only
npm run check          # everything CI checks
npm run build          # compile to dist/
npm start              # run the compiled build
```

## 8. Publishing

```bash
npm run check && npm run build     # make sure the first commit is green
git add .
git status                         # confirm no node_modules/, dist/ or .env files are staged
git commit -m "chore: initial project scaffold"
git push -u origin main
```

Why: `-u` makes local `main` track `origin/main`, so later pushes are just `git push`. The
push also triggers the first CI run, which you can watch in the repo's **Actions** tab (or
with `gh run watch`).

## 9. Next steps

- **CI** is already in `.github/workflows/ci.yml`. On every push to `main` and every pull
  request it installs with `npm ci`, runs `npm run check`, then builds.
- **Protect `main`**: Settings → Branches → add a rule for `main` that requires a pull
  request and the `CI / check` status check before merging.
- **Work on branches**: `git switch -c feat/<name>`, commit, `git push -u origin HEAD`, then
  open a PR (`gh pr create --fill`).
- **Keep dependencies current**: run `npm outdated` regularly, or enable Dependabot.
- **Grow tests alongside code**: each new module in `src/` gets a matching `tests/*.test.ts`.
- **Replace the placeholders**: the README description, `LICENSE`, and the example
  `greet` module and test.
- **Apply `reference.html`** if you have not already, starting with the steps marked
  **[ref]**.
