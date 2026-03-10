# UI Template

Lightweight React UI template with TypeScript, ESLint, Prettier, Vitest, and React Router.

## Requirements

- **Node.js 18+** (recommended: 20 LTS). The tooling (Vite, ESLint, Vitest) expects a modern Node version.

## Setup

```bash
npm install
```

Optional: copy `.env.example` to `.env` and set any `VITE_*` variables you need. Only variables prefixed with `VITE_` are exposed to the client (`import.meta.env.VITE_*`).

## Scripts

| Script                 | Description                   |
| ---------------------- | ----------------------------- |
| `npm run dev`          | Start dev server              |
| `npm run build`        | Type-check and build for prod |
| `npm run preview`      | Preview production build      |
| `npm run lint`         | Run ESLint                    |
| `npm run lint:fix`     | ESLint with auto-fix          |
| `npm run format`       | Format with Prettier          |
| `npm run format:check` | Check formatting only         |
| `npm run test`         | Run Vitest (watch)            |
| `npm run test:run`     | Run Vitest once (e.g. CI)     |

## Format on save

With the [Prettier extension](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) installed, opening this project in VS Code or Cursor will use the workspace `.vscode/settings.json` so that saving a file formats it with Prettier.

## Debugging tests

In VS Code or Cursor, open **Run and Debug** (Ctrl+Shift+D / Cmd+Shift+D), choose **Debug Vitest Tests** to run all tests under the debugger, or **Debug Current Vitest File** to run only the open test file. Set breakpoints and press F5 to start.

## Structure

- `src/components/` – Reusable UI components
- `src/layouts/` – Layout components (e.g. `PageLayout` with header + outlet)
- `src/pages/` – Route-level pages
- `src/test/setup.ts` – Vitest + React Testing Library setup (e.g. jest-dom)

Tests live next to code (`*.test.tsx`) or in `__tests__`; Vitest discovers them automatically.
