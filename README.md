# Garvil Shah — Portfolio

Single-page portfolio for Garvil Shah — AI/ML & Data Engineer.

- `/` — hero, projects, experience, skills, blog, contact. Light/dark toggle in the nav.
- `/projects/[slug]` — a dedicated page per project (e.g. `/projects/modelforge`), statically generated from `data/projects.ts`.

> **TODO, needs your input:** `data/profile.ts`'s `linkedin` URL (`linkedin.com/in/garvilshah`) is a guess, not a confirmed link — you never gave me the real LinkedIn URL. Please send it so it's not a broken/wrong link in production.

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS · Lucide icons.

Fully static content — no database, no required env vars. All content lives in `data/*.ts`.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
app/                     Next.js App Router entry (layout, page, projects/[slug], globals.css, opengraph-image)
components/ThemeToggle   Light/dark mode toggle
data/                     Content: profile, experience, skills, blog, projects
public/                   Static assets, incl. Garvil_Shah_Resume.pdf
```

To update content (new project, new role, new blog post), edit the relevant file in `data/` — no component changes needed.

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel, "Add New Project" → import the repo.
3. Framework preset: Next.js (auto-detected). No environment variables required.
4. Deploy.

Resume PDF is served from `/Garvil_Shah_Resume.pdf` (in `public/`), so download/open links work immediately after deploy.
