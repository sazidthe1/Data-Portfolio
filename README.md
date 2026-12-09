# Sazidul Islam — Data Analytics & Information Management Portfolio

A responsive personal portfolio built with **Next.js**, **TypeScript**, and **Tailwind CSS**.

## Live site

After the GitHub Pages workflow completes, the site will be available at:

https://sazidthe1.github.io/Data-Portfolio/

## Run locally

Requirements: Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

The project is configured with Next.js static export. The generated website is written to the `out/` directory.

## Deploy with GitHub Pages

A GitHub Actions workflow in `.github/workflows/deploy.yml` builds the site and publishes the `out/` directory whenever changes are pushed to `main`.

In the repository settings, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. The workflow then handles publishing.

## Project structure

- `app/page.tsx` — portfolio content
- `app/layout.tsx` — root layout and metadata
- `app/globals.css` — styling
- `next.config.ts` — static export and GitHub Pages base path
- `.github/workflows/deploy.yml` — automated deployment

## Before sharing publicly

- Replace `YOUR_EMAIL@example.com` in `app/page.tsx` with your preferred contact email.
- Verify employment dates, titles, metrics, and project descriptions.
- Replace illustrative case-study previews with approved, non-confidential work samples.
- Add a CV PDF, favicon, and social preview image.

## Hosting limitation

GitHub Pages serves static files only. This deployment supports the current portfolio, but Next.js server-side rendering, API routes, and server actions are not available on GitHub Pages.

## Contact

- LinkedIn: https://www.linkedin.com/in/sazidulisl/
