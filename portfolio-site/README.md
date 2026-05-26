# UX Portfolio Site

Next.js portfolio shell for Joshua Meisenbacher.

## Run

This workspace currently has `node` available, but `npm`, `pnpm`, `yarn`, and `corepack` were not on PATH during setup. Once a package manager is available:

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Preview Without Install

Open `preview.html` directly in a browser to inspect the homepage direction without building Next.

## Structure

- `app/page.tsx`: homepage
- `app/work/[slug]/page.tsx`: reusable case study template
- `lib/projects.ts`: structured project and case-study content
- `public/projects`: local project visuals copied from the portfolio workspace
