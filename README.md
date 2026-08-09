# Hassan — Developer Portfolio (Next.js)

A modern, responsive personal portfolio built with the **Next.js 14 App Router**,
React, TypeScript, and CSS Modules — with a dark/light theme toggle and a
data-driven section architecture. This is the Next.js port of the original
Angular build.

## Run it

```bash
npm install
npm run dev
# open http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

> Requires Node.js 18.18+ (Node 20+ recommended).

## Architecture

```
src/
├─ app/
│  ├─ layout.tsx        Root layout — metadata (SEO), fonts, ThemeProvider, Navbar/Footer
│  ├─ page.tsx          Home page — composes all sections
│  └─ globals.css       Design tokens + global utilities
├─ components/          One component + CSS Module per section
│  ├─ Icon.tsx          Reusable inline-SVG icon set
│  ├─ Navbar.tsx        (client) scroll state, theme toggle, mobile menu
│  ├─ Hero.tsx          Terminal-style hero
│  ├─ About.tsx  Skills.tsx  Experience.tsx  Projects.tsx (client, filtering)
│  ├─ Education.tsx  Services.tsx  Contact.tsx (client, validated form)  Footer.tsx
├─ lib/
│  ├─ theme.tsx         Theme React Context (replaces Angular ThemeService)
│  ├─ Reveal.tsx        Scroll-reveal hook + wrapper (replaces RevealDirective)
│  └─ scroll.ts         Smooth-scroll helper
├─ data/                Content in separate TS files
│  ├─ skills.ts  projects.ts (+ PROJECT_CATEGORIES)  site.ts
└─ types/index.ts       Shared interfaces
```

## How the Angular pieces map to Next.js

| Angular | Next.js / React |
|---|---|
| Standalone components | React components (server by default, `'use client'` where interactive) |
| `ThemeService` (signals) | `ThemeProvider` React Context + `useTheme()` |
| `RevealDirective` | `useReveal()` hook + `<Reveal>` wrapper (IntersectionObserver) |
| `PortfolioDataService` | Plain data modules in `src/data/` |
| Reactive Forms + Validators | Controlled form + `validate()` in `Contact.tsx` |
| Angular Router | App Router (`app/` — single page here, extensible) |
| Component `.css` | CSS Modules (`*.module.css`) + `globals.css` tokens |
| `index.html` meta / JSON-LD | `metadata` export + JSON-LD in `layout.tsx` |

## Editing content

All content lives in `src/data/` — update those files to change skills, projects,
experience, education, services and contact details. Adding a project to
`projects.ts` automatically updates the category filter.

## Notes

- Server/Client split follows App Router best practice: static sections render on
  the server; only Navbar, Projects (filter), Contact (form), Footer, and the
  `Reveal`/`Icon` primitives are client components.
- The contact form is front-end only (validates + confirms). Wire `onSubmit` in
  `Contact.tsx` to an API route or email service (Formspree/EmailJS) to deliver
  messages. A Next.js **Route Handler** (`app/api/contact/route.ts`) is the
  natural place for this.
- Theme is applied after mount to avoid hydration mismatch; it respects
  `prefers-color-scheme` and persists to `localStorage`.
- SEO: `metadata` API, Open Graph, JSON-LD, semantic HTML; reduced-motion
  respected.
