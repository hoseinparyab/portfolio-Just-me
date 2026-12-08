# portfolio-Just-me

Personal portfolio of **Hosein Paryab** — UI/UX designer & front-end developer.

A bilingual (English / Persian RTL) portfolio with case studies, field notes and a
showreel. The visual language is playful: a dark canvas, dotted rainbow, chunky
buttons, springy micro-interactions and scroll-reveal animations.

## Tech

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- CSS Modules, custom properties and CSS logical properties (RTL/LTR)
- `next-mdx-remote` for case studies and field notes
- `lucide-react` icons, self-hosted Google fonts via `next/font`
- Light/dark theme with a system-aware, localStorage-backed toggle
- Accessible motion with `prefers-reduced-motion` support

## Scripts

```bash
pnpm install     # install dependencies
pnpm dev         # start the dev server on http://localhost:3000
pnpm build       # production build
pnpm start       # serve the production build
pnpm typecheck   # TypeScript check
```

## Structure

```
content/          MDX case studies & field notes (en + fa)
public/           static assets (resume, images)
src/app/          App Router routes, metadata, sitemap
src/components/   UI components (header, hero, cards, demos…)
src/lib/          i18n dictionary, content loaders, metadata helpers
src/styles/       design tokens + global styles
```

---

© Hosein Paryab
