<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project Overview

- **Name**: `news-ia`
- **Stack**: Next.js (`^16.5.0`) and React (`^19.3.1`), using the App Router (`app/`) in JavaScript.
- **Locale**: Currently configured as `pt-BR` in `app/layout.js`.
- **Language Convention**: Keep all documentation in `AGENTS.md` and texts/comments in the codebase in English.
- **Scripts (`package.json`)**: `dev` (`next dev`), `build` (`next build`), and `start` (`next start`).
- **Current Structure**:
  - `package.json`: project dependencies and scripts.
  - `app/layout.js`: root layout with `lang="pt-BR"` and title `News IA`.
  - `app/page.js`: minimal home page centering a list of names (`Rafael`, `Mariana`, `Martina`, `Gabi`).
- **Current State**: initial project skeleton, with no news features or AI integration implemented yet.
