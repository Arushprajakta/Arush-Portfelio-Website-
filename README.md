# Arush Vijaykant Nyayadhish — Portfolio Website

Modern component-based portfolio built with **Angular 22**, **TypeScript**, **Tailwind CSS v4**, and **Netlify Forms**.

## Features
- **Modular Angular Standalone Components:** Clean separation of header, hero, experience timeline, filterable project cards, detail modal, skills, credentials, and contact sections.
- **Typed Data Layer:** All profile content lives in `src/app/data/portfolio.data.ts` for easy updates.
- **Netlify Forms Contact Form:** Direct inquiry submissions (with validation, honeypot spam protection, and local `mailto:` / WhatsApp fallback when previewing outside Netlify).
- **Direct Voice Calling & WhatsApp:** `tel:+917721959316`, `tel:+919511656721`, `wa.me/917721959316`, and copy-to-clipboard email with fallback.
- **Accessible Native Primitives:** Native `<dialog>` project modal and `<details>`/`<summary>` expandable experience timeline.

## Local Development (Node.js)
```bash
npm install
npm start
```
Opens the live dev server at `http://localhost:4200` (auto-reloads on save).

## Running in Visual Studio 2026
Open **`arush-portfolio.slnx`** in Visual Studio 2026 (instead of *Open Folder*), then click the **green Play button** (`F5`). Visual Studio runs `npm start` and opens the site in your browser.

## Scripts
- `npm start` — Run Angular dev server on `http://localhost:4200`
- `npm run build` — Build production bundle to `dist/arush-portfolio/browser`
- `npm test` — Run Vitest unit tests

## Deploy to Netlify
Push to GitHub and connect the repo in Netlify. [netlify.toml](netlify.toml) automatically configures:
- **Build command:** `npm run build`
- **Publish directory:** `dist/arush-portfolio/browser`
- **SPA redirect:** `/* → /index.html (200)`
- **Netlify Forms:** Automatically detected via the static hidden `<form name="contact" data-netlify="true">` in `src/index.html`.
