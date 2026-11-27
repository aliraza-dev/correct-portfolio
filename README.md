# Ali Raza — Portfolio

Single-page portfolio built with Next.js 16 (App Router), React 19, Tailwind CSS 4 and Motion.

## Develop

Requires Node 22 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build
```

## Editing content

All copy lives in `data/` and mirrors the résumé:

| File | Content |
|---|---|
| `data/profile.ts` | Name, title, summary, contact links, nav items, hero stats |
| `data/skills.ts` | Skill groups |
| `data/experience.ts` | Work history |
| `data/projects.ts` | Projects |
| `data/credentials.ts` | Certifications and education |

## Theming

Colour, font and radius tokens are defined at the top of `app/globals.css`. Dark is the default; the `.light` block holds the light-mode overrides.

## Deployment

Deployed on Vercel from this repository. No extra configuration is needed.
