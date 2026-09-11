# Repository Guidelines

## Project Structure & Module Organization

This is the **Anjos dos Gatos** React frontend, built with Vite and TypeScript.
Application code lives in `src/`. Organize work by feature: `pets/`,
`adoption_form/`, `forms/`, `photo/`, and `login/` contain their related UI,
hooks, styles, and API service modules. Shared concerns belong in `src/auth/`,
`src/api/`, `src/layout/`, `src/components/`, and `src/styles/`. Routes are
defined in `src/App.tsx`; `src/main.tsx` is the browser entry point. Put static
files in `public/` and imported assets in `src/assets/`.

## Build, Lint, and Development Commands

- `npm install` installs the locked project dependencies.
- `npm run dev` starts the Vite development server.
- `npm run lint` runs ESLint across TypeScript and TSX files.
- `npm run build` type-checks with `tsc -b` and creates the production bundle in
  `dist/`.
- `npm run preview` serves the production bundle locally after a build.

`npm run allround` builds and copies `dist/` to `/var/www/html/`; use it only
when deploying to that local web-server target because it requires `sudo`.

## Coding Style & Naming Conventions

Write TypeScript and React function components. Follow the surrounding file's
formatting: most components use two-space indentation, double quotes, and
semicolon-terminated statements. Use PascalCase for components and their files
(`PetFormModal.tsx`), camelCase for hooks and functions (`usePetOperations`),
and `*Service.ts` for API wrappers. Keep feature-specific CSS beside its feature
and use `.module.css` only when importing scoped class names. Import types with
`type` when appropriate. Run `npm run lint` before submitting; ESLint enforces
React Hooks rules, React Refresh compatibility, and TypeScript recommendations.

## UI Design System

Use `src/styles/design-system.css` for shared colors, spacing, typography,
buttons, forms, cards, modals, feedback, and layout primitives. The interface
uses a warm nonprofit palette; prefer semantic classes such as `btn-primary`,
`btn-danger`, and `card` over new hard-coded colors, gradients, or shadows.
Scope feature styling with a feature-prefixed class or CSS Module—do not style
global selectors such as `body`, `.form-group`, or `.modal-title` from a feature
stylesheet. Keep desktop navigation usable as a persistent sidebar and retain
the mobile drawer behavior below the shared responsive breakpoint.

## Testing Guidelines

No test framework or coverage target is currently configured. For every change,
run `npm run lint` and `npm run build`; manually exercise the affected route in
the development server, including loading, error, and form-submission states.
When adding a test setup, keep tests near the feature they cover and name them
after the behavior being verified.

## Commit & Pull Request Guidelines

Recent commits use short, plain-language descriptions such as `pet page now can
manage photos for each element`. Keep commits focused and describe the visible
change in the imperative or concise present tense. Pull requests should explain
the user-facing result, link the relevant issue when one exists, and include
screenshots for UI changes. State the validation commands run and call out any
API or configuration assumptions.
