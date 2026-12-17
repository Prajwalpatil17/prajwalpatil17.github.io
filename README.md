# Prajwal Patil — Data Analyst Portfolio

Personal portfolio built with **React + Vite + Tailwind CSS**, deployed to **GitHub Pages**.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Edit content

All text, links, skills and projects live in **`src/data/profile.js`**. To add a resume download button,
place the PDF at `public/resume.pdf` and set `resume: '/resume.pdf'` in that file.

## Deploy to GitHub Pages

Live at **https://prajwalpatil17.github.io/**.

Every push (or web upload) to `main` triggers `.github/workflows/deploy.yml`, which runs
`npm ci` + `npm run build` and publishes `dist/` to GitHub Pages
(Settings → Pages → Source: **GitHub Actions**). Progress is visible in the repo's **Actions** tab.

> Using a different repo name (e.g. `portfolio`)? Set `base: '/portfolio/'` in `vite.config.js`.
