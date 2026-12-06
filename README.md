# Inkaran Kanagalingam — Software Engineering Portfolio

Personal portfolio built with **React 18**, **Vite**, **Tailwind CSS v4**, and **Lucide Icons** using a **Midnight Indigo & Violet** theme (with light/dark mode toggle).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel (Get a Recruiter Link)

### Option A: Deploy via GitHub + Vercel (Recommended — Auto-deploys on every push)
1. Create a new repository on GitHub (e.g., `portfolio`) at https://github.com/new.
2. Push this local repository to GitHub:
   ```bash
   git branch -M main
   git remote add origin https://github.com/INKARAN001/portfolio.git
   git push -u origin main
   ```
3. Go to [vercel.com/new](https://vercel.com/new), sign in with GitHub, select your `portfolio` repository, and click **Deploy** (Vercel auto-detects Vite using `vercel.json`).
4. Share your live `https://<project-name>.vercel.app` link with recruiters!

### Option B: Instant Deploy via Vercel CLI
```bash
npx vercel --prod
```
Follow the browser login prompt on first run, accept the defaults, and Vercel will output your live production URL immediately.

## Customize Content

All profile details, contact links, projects, skills, and coursework live in [`src/data/portfolioData.js`](src/data/portfolioData.js).
