# Portfolio

Personal portfolio of Suchitra Pattanayak, Senior React Developer.

Live site: https://portfolio-zeta-six-91rw7gf74f.vercel.app

## What it shows

- A hero where the name lights up under the cursor (and drifts on its own on touch screens).
- A reading-progress line and a career timeline that draws itself as you scroll.
- Motion that stops when the visitor has "reduce motion" turned on.
- Keyboard navigation, a skip link, visible focus rings and semantic landmarks.

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion. Fonts (Bricolage Grotesque, Hanken Grotesk) are self-hosted through Fontsource, so no request goes to a font CDN.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Edit the content

All text lives in `src/data/site.ts`: tagline, skills, projects, career. To mark a project as finished, set its `status` to `"live"` and add its `url`.

## Structure

```
src/app/            page, layout, global styles and design tokens
src/components/     Header, Hero, Timeline
src/data/site.ts    all site content
public/             portrait image
```
