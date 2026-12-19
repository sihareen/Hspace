# Hspace Portfolio

Personal portfolio of an Electrical Engineering graduate specializing in IoT,
Embedded Systems, and Telemetry. Swiss-style, high-contrast one-page site with a
Prisma-backed admin area for managing projects and experience.

## Tech stack

- **Framework:** Next.js 16 (App Router), React 19
- **Styling:** Tailwind CSS 4, CSS custom-property design tokens
- **Database:** Prisma + PostgreSQL
- **Fonts:** Archivo (variable width) for display/body, JetBrains Mono for metadata

## Getting started

Prerequisites: Node 24.x and a PostgreSQL database.

```bash
npm install
cp .env.example .env   # fill in DATABASE_URL, AUTH_SECRET, and admin credentials
npm run prisma:migrate
npm run dev
```

Open http://localhost:3000.

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | `prisma generate` + production build |
| `npm run start` | Production server |
| `npm run lint` | ESLint |
| `npm run prisma:seed` | Seed the database |

## Administration

Protected admin area (content management for projects and experience):

- `/admin/login`
- `/admin/projects`
- `/admin/experiences`

## Project structure

- `src/app` — routes, layout, and global styles (`globals.css`)
- `src/components`
  - `sections` — main page sections (hero, projects, experience, expertise, about, contact)
  - `shared` — header and footer
  - `brand` — the official Hspace brand mark (`HspaceMark`)
  - `admin` — admin UI and forms
  - `ui` — atomic components
- `src/data` — static site content
- `src/lib` — auth, Prisma client, validation, and helpers
- `prisma` — schema and seed
- `public` — static assets
  - `icons` — official Hspace brand icon V1 (favicon and app icons)
  - `project-covers` — project thumbnail images
  - `profile` — profile portrait
  - `cv.pdf` — resume

## Design notes

- **Direction:** "Column Proof" — rigid grid, bold typography, high-contrast palette.
- **Accent:** `#ff4f00` (engineering orange).
- **Theme:** light/dark via `data-theme` on `<html>`; every token has a dark counterpart.
- **Brand icon:** official Hspace V1 (navy rounded tile, white `h`, orange dot),
  used in `src/components/brand/hspace-mark.tsx` and `public/icons/`.
