# Frontend UZ

A personal website and a free frontend learning platform in Uzbek.
Lessons cover HTML, CSS, JavaScript, React, Next.js and TypeScript, plus interview questions for junior and middle developers.

**Live:** https://frontend-lessons-tan.vercel.app/

> 🚧 Work in progress. New features and lessons are added regularly.

## Tech stack

- [Next.js](https://nextjs.org) (App Router)
- JavaScript
- [Tailwind CSS](https://tailwindcss.com)
- MDX for lessons (planned)
- ESLint + Prettier
- Netlify for deployment

## Features

- [ ] Home and About pages
- [ ] Learning tracks: HTML, CSS, JavaScript, React, Next.js, TypeScript
- [ ] Lesson pages with code examples, images and videos
- [ ] Interview questions with filters and search
- [ ] Dark mode
- [ ] SEO: metadata, sitemap, Open Graph

## Getting started

```bash
git clone https://github.com/oromova/frontend-uz.git
cd frontend-uz
npm install
npm run dev
```

Open http://localhost:3000.

| Script           | Description                  |
| ---------------- | ---------------------------- |
| `npm run dev`    | Start the development server |
| `npm run build`  | Build for production         |
| `npm run start`  | Run the production build     |
| `npm run lint`   | Check code with ESLint       |
| `npm run format` | Format code with Prettier    |

## Git workflow

This project follows **Git Flow**:

- `main`: production, deployed to Netlify
- `develop`: integration branch with its own preview deploy
- `feature/*`, `fix/*`, `docs/*`, `chore/*`: one branch per task, merged into `develop` through pull requests

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org).

## Author

**Yulduz Oromova**, frontend developer
GitHub: [@oromova](https://github.com/oromova)
