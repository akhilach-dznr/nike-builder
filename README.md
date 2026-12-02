# nike-builder

TODO: one or two sentences on what this project does and who it is for.

## Requirements

- Node.js 24 (see `.nvmrc`; run `nvm use` if you use nvm)
- npm 10 or later (ships with Node)

## Getting started

```bash
npm install
npm run dev          # serve http://localhost:3000, restarting on change
```

## Scripts

| Command             | What it does                                       |
| ------------------- | -------------------------------------------------- |
| `npm run dev`       | Serve the page from source, restarting on change   |
| `npm run build`     | Compile `src/` to `dist/`                          |
| `npm start`         | Run the compiled build                             |
| `npm test`          | Run the test suite once (Vitest)                   |
| `npm run lint`      | Lint with ESLint                                   |
| `npm run format`    | Format everything with Prettier                    |
| `npm run typecheck` | Type-check without emitting                        |
| `npm run check`     | Format check, lint, type-check, and test (CI gate) |

## Project layout

```
src/        server code (entry point: src/index.ts, routes in src/server.ts)
public/     the web page served at /
tests/      Vitest tests (*.test.ts)
docs/       project documentation, including SETUP.md
.github/    CI workflow
.vscode/    shared editor settings and recommended extensions
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for branching and commit conventions.

## License

See [LICENSE](LICENSE). (A license has not been chosen yet.)
