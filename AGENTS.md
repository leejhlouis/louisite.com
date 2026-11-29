# Repository Guidelines

## Project structure and module organization

This Next.js portfolio uses React, TypeScript, MDX, and Tailwind CSS. Routes live in `src/app/`; `(main)` contains the primary pages. Organize reusable UI under `src/components/`. Put hooks in `src/hooks/`, data in `src/constants/`, types in `src/types/`, utilities in `src/utils/`, and posts in `src/content/posts/`. Store assets in `public/` and global styles in `src/styles/main.css`.

## Build, test, and development commands

- `pnpm install --frozen-lockfile` installs dependencies from `pnpm-lock.yaml`.
- `pnpm dev` starts the local server at `http://localhost:3000`.
- `pnpm build` catches compilation and type errors.
- `pnpm start` serves the production build.
- `pnpm lint` checks TypeScript and TSX with zero warnings allowed.
- `pnpm format:check` verifies formatting; `pnpm format` applies it.
- `pnpm typecheck` runs strict TypeScript validation.

## Coding style and naming conventions

Follow `.prettierrc.json`: 2-space indentation, single quotes, no semicolons, and 100-character lines. Tailwind classes sort through Prettier. Do not use Tailwind `@apply`; compose Tailwind utilities in reusable React components instead. Prefer the `@/` alias for `src` imports. Use PascalCase for components (`ProjectCard.tsx`), a `use` prefix for hooks (`useMounted.ts`), camelCase for utilities, and PascalCase for types.

## Product and design guardrails

Treat `PRODUCT.md` and `DESIGN.md` as sources of truth. Preserve the LOUI**SITE** identity, Louis Gustavo as author, and a direct first-person voice. Lead with verifiable work and balance frontend and backend experience. Never invent employers, clients, metrics, awards, testimonials, credentials, or project outcomes.

Maintain the warm neutral, violet-accented system in both themes. Use semantic light/dark token pairs without changing hierarchy or geometry. Reserve violet for interactive signals. Use Geist for reading and Geist Mono for labels or code. Follow the 4 px spacing rhythm and 6 px, 8 px, 12 px, and 16 px radius scale. Prefer borders, tone, translucency, and blur over heavy shadows. Preserve keyboard focus, reduced motion, responsive layouts, and narrow reading widths.

**Non-negotiable:** Preserve the existing fade-in with its upward motion and staggered timing, and keep the homepage hero’s animated gradient on “web interfaces” and “backend systems.” Keep content visible before hydration and honor reduced motion with a still gradient and no entrance animation.

## Testing guidelines

No automated test framework or coverage target exists. Run `pnpm lint`, `pnpm typecheck`, and `pnpm build`. Check affected routes in both themes, at mobile and desktop widths, with keyboard navigation and reduced motion. Name future tests `*.test.ts` or `*.test.tsx`.

## Commit and pull request guidelines

Recent history uses prefixes such as `feat:`, `feat(blog):`, `fix(sitemap):`, and `chore:`. Write imperative, focused subjects and add a scope when useful. Pull requests must explain the visible change, link relevant issues, list validation, and include before-and-after screenshots for visual work. Keep unrelated refactors in separate pull requests.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
