# Siddh Shah — Portfolio

Personal portfolio website — an immersive, minimal, Billie-style single-page site.

**Live:** https://siddh5320.github.io/resume-porfolio/

## Stack
React 18 + Vite · Tailwind CSS · Lenis (smooth scroll) · Framer Motion · lucide-react

## Develop
```bash
npm install
npm run dev      # http://localhost:5173/resume-porfolio/
```

## Build
```bash
npm run build    # outputs to /dist
npm run preview  # preview the production build
```

## Edit content
All text, experience, projects and skills live in a single file:
`src/data/content.js` — edit there without touching components.

The downloadable resume is `public/resume.pdf`.

## Deploy (GitHub Pages, automatic)
1. Push to the `main` branch of the `resume-porfolio` repo.
2. The workflow in `.github/workflows/deploy.yml` builds and deploys automatically.
3. In **Settings → Pages**, set **Source** to **GitHub Actions** (one-time).

> The Vite `base` is `/resume-porfolio/` and must match the repo name exactly.

## Structure
```
src/
├── components/   Navbar, Hero, About, Experience, Projects, Contact,
│                 CustomCursor, SmoothScroll, Reveal
├── data/content.js   single source of editable content
├── App.jsx
├── main.jsx
└── index.css
```
