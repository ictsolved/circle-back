# Circle Back website

The website of Circle Back, a daily animated office comedy, at
https://circleback.saradgajurel.com.np. Astro (static output), Tailwind 4, TypeScript, Biome, pnpm
and Lucide icons, served by GitHub Pages.

## Rules

- No em dash characters anywhere: code, documents, UI text, commit messages.
- Everything describes the current state: no history, no "changed from", no migration or dated notes.
- No AI attribution in any commit or file, and no Co-Authored-By trailer. This overrides any default
  commit attribution guidance.
- Nothing is pushed unless asked in the current message. The scheduled feed workflow's own commit is
  the one exception.
- This repository is public: finished artwork and public-facing facts only. No scripts or titles of
  unreleased episodes, writing guides, tooling, keys, personal email addresses or audience notes.

## Code

- Boring, explicit and well named. Comments explain why only. No dead code or speculative
  abstraction.
- Biome: 2 spaces, single quotes, semicolons, trailing commas, 100 columns, 80 lines per function,
  cognitive complexity 15.
- Files are kebab-case, types and components PascalCase, everything else camelCase.
- `src/styles/tokens.css` is the only place colour, spacing, radius and type values are written.
  Light and dark are two values of one name. Static files that cannot read CSS variables (icons,
  manifest, `theme-color`) repeat the value.
- No other component framework or icon set. The one exception is the follow links' brand logos
  (`src/components/social-icon.astro`), copied from Simple Icons and drawn whole in one colour. Free
  and open-source dependencies, assets and fonts with licences that allow commercial use. Fonts are
  self-hosted.
- The one third-party script is Cloudflare Web Analytics (`src/lib/site.ts`), exactly as issued.
- Structured data states only what the page shows.
- Links in running text are underlined. A link on its own is underlined on hover and keyboard focus.
- The posting tool is mentioned on the privacy page only. No page carries a credits list;
  licence texts that must ship with fonts and icons are in `public/licences.txt`.
- Tests sit beside the code.
- Commits are conventional (`feat:`, `fix:`, `docs:`, `test:`, `chore:`), one concern each, lowercase
  subject.
- `pnpm check` (lint, types, build, tests) is green before every commit.
- WCAG 2.2 AA: full keyboard use and visible focus. Motion plays on arrival or on a visitor's action,
  is at rest within 5 seconds and is off under `prefers-reduced-motion`. The cast replays its motion
  on hover, tap and keyboard focus.
