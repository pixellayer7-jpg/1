# PixelLayer L.L.C — React Landing Page

> **Portfolio highlight** · [My GitHub](https://github.com/pixellayer7-jpg) · **Live demo:** [Marketing landing](https://pixellayer7-jpg.github.io/1/)  
> React 19 · Vite 8 · Vitest 5 · Playwright · ESLint 10 · Responsive · Bilingual (EN/中文) · Formspree · GitHub Actions CI  
> _(Repo name on GitHub: [`1`](https://github.com/pixellayer7-jpg/1))_

A simple, professional landing page for **PixelLayer L.L.C**, built with **React** and **Vite**. Frontend & web development for startups and small businesses.

> PixelLayer L.L.C provides frontend & React development for startups and small businesses.

- **Contact**: `pixellayer7@gmail.com`
- **Live demo**: [https://pixellayer7-jpg.github.io/1/](https://pixellayer7-jpg.github.io/1/)
- **Quote calculator**: [https://pixellayer7-jpg.github.io/project-estimator/](https://pixellayer7-jpg.github.io/project-estimator/) (linked from Hero & Process)

## For clients / 给客户看的说明

- **What you get｜你会得到什么**  
  A fast, modern React website or landing page tailored to your product or business.  
  为你的产品或公司定制一套加载快、观感现代的 React 官网/落地页。

- **Typical projects｜常见项目类型**  
  SaaS / 产品落地页、数据看板 / Web App 界面、企业/工作室官网。  
  （对应页面中的 Projects 区块，可按你的实际需求调整。）

- **How we work｜合作方式**  
  Simple requirements → short call or email → fixed quote & timeline → staged delivery with review links.  
  先通过邮件简单确认需求，再给出报价与周期，中间会提供线上预览链接方便你随时反馈。

![Tech: React, Vite](https://img.shields.io/badge/React-19-61dafb?logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite)
[![CI](https://github.com/pixellayer7-jpg/1/actions/workflows/ci.yml/badge.svg)](https://github.com/pixellayer7-jpg/1/actions/workflows/ci.yml)

## Features

- **Hero** — Clear headline and call-to-action
- **Services** — What you offer (Landing Pages, React Apps, UI & Integration)
- **Projects** — Types of work you can build (landing, dashboard, website)
- **Pricing preview** — Transparent USD tiers with deep links to the calculator (`?type=`)
- **Client types** — Who PixelLayer builds for (startups, SMB, agencies, bilingual)
- **CTA band** — Pre-contact conversion block before the form
- **Commercial flow doc** — `docs/COMMERCIAL-FLOW.md` (discovery → quote → handoff → SOW)
- **FAQ** — Common client questions before contact
- **Case studies** — Summary cards at `#cases` (`?section=cases`) plus dedicated, deep-linkable `?case=<id>` detail pages with architecture, trade-offs, verification evidence, print/PDF, and copyable share links (browser Back/Forward supported)
- **Recent milestones narrative** — Recruiter-oriented `#milestones` (`?section=milestones`) narrative covering Oct – Dec 2026 releases across landing, calculator, and API, with current version pins and one-click copy summary
- **Changelog** — Bilingual release timeline for landing / calculator / API (`#changelog`)
- **Interview walkthrough** — 5-minute demo path: landing → calculator → proposal → CRM → Rongen (`#walkthrough` or `?section=walkthrough`); links the [interview one-pager](https://github.com/pixellayer7-jpg/pixellayer7-jpg/blob/main/INTERVIEW-DEMO.md)
- **SEO** — `robots.txt` + `sitemap.xml` with lang variants and crawlable `?section=` deep links
- **Client status portal** — Calculator builds a live `?portal=quote` page (same estimate); with `VITE_QUOTE_API_URL`, live quotes drive milestones from API status (`sent` / `accepted` / `declined`). Sample demo remains at `?portal=demo`
- **Shareable proposal** — Calculator **Open proposal** opens `?proposal=sow` (typed name to accept, filled dates, portal kickoff, downloadable engagement record). With `VITE_QUOTE_API_URL`, `?proposal=sow&ref=<uuid>` hydrates from estimator-api.
- **Contact** — Mailto-first with one-click copy email; optional Formspree/API when configured
- **Deliverables** — Typical in/out of scope for client expectations
- **Legal** — Privacy & terms summary (not legal advice)
- **SOW template** — `docs/SOW-TEMPLATE.md` for written proposals
- **Responsive** — Works on mobile and desktop
- **Dark theme** — Easy on the eyes, easy to customize

## Tech Stack

- [React](https://react.dev/) 19
- [Vite](https://vitejs.dev/) 8 (Node 22.13+)
- [Vitest](https://vitest.dev/) 5 + jsdom 29 + Testing Library
- [Playwright](https://playwright.dev/) e2e on the production build (Chromium, in CI), plus [axe-core](https://github.com/dequelabs/axe-core) WCAG 2.1 AA scans that fail on serious or critical issues
- [ESLint](https://eslint.org/) 10 with React Hooks and `@eslint-react`, same flat config as the calculator
- Plain CSS (no UI framework)

## Quick Start

```bash
# Install
npm install

# Dev server (http://localhost:5173)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Format (Prettier) and lint (ESLint)
npm run format
npm run format:check
npm run lint

# Unit tests (Vitest) and browser e2e (Playwright; first run: npx playwright install chromium)
npm test
npm run test:e2e
npm run test:coverage # v8 coverage with gates; CI posts the table to the job summary
```

## Customize

This repo is configured for **PixelLayer L.L.C** by default.  
If you fork it for your own business, you can:

- **Change branding**
  - Update title and meta in `index.html`
  - Update logo text in `src/components/Hero.jsx`
  - Update footer brand in `src/components/Footer.jsx`

- **Change contact email**
  - In `src/components/Contact.jsx`, replace `pixellayer7@gmail.com` with your email.

- **Connect the form**
  - The form is set up for [Formspree](https://formspree.io/). Sign up, create a form, then in `src/components/Contact.jsx` replace `YOUR_FORM_ID` with your Formspree form ID. Messages will be sent to your email.

## Deploy

- **Vercel**: Connect this repo → deploy. No extra config needed.
- **Netlify**: Connect repo, build command `npm run build`, publish directory `dist`.
- **GitHub Pages**: Use `base: './'` (already set in `vite.config.js`). Workflow [`.github/workflows/pages.yml`](./.github/workflows/pages.yml) builds and publishes `dist`. Optional Actions **variable or secret** `VITE_LEAD_API_URL` (falls back to `VITE_QUOTE_API_URL`) lets the contact form `POST` to estimator-api. Leave it unset until the API is live.

## About PixelLayer L.L.C

PixelLayer L.L.C is a one-person frontend studio focused on:

- React-based web apps and dashboards
- High-converting landing pages
- Clean, maintainable UI code

Based in the U.S., open to remote clients worldwide.

## License

MIT. Use it for your own company or clients. See [LICENSE](./LICENSE).

---

**Looking for a frontend developer?**  
PixelLayer L.L.C builds fast, clean React frontends for startups and small businesses.  
For projects and collaboration, email **pixellayer7@gmail.com**.
