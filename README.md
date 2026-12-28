# Helder Lagrisola — Portfolio

A modern, minimalist, high-performance personal portfolio built with React, Vite, Tailwind CSS, Three.js, Anime.js, and Lucide icons.

## Stack

- **React 18** (functional components + hooks) + **Vite**
- **Tailwind CSS** (Satoshi font via Fontshare as the default `sans`)
- **Three.js** — interactive WebGL background (wireframe geometry + particle field)
- **Anime.js** — staggered entrance + scroll-triggered reveals
- **Lucide React** — icons

## Getting started

```bash
npm install
npm run dev       # start dev server
npm run build     # production build (outputs to dist/)
npm run preview   # preview the production build
```

## Editing content

All copy and content lives in plain data files — no need to touch components:

| File | What it controls |
| --- | --- |
| `src/data/site.js` | Name, role, headline, intro, nav links, email, social links, portrait path |
| `src/data/projects.js` | The 4 project cards (title, tags, description, links, icon, color) |
| `src/data/about.js` | Bio paragraphs, services, and the tech/tool pill list |

## The portrait

The hero uses `public/assets/portrait.jpg` (your GitHub avatar). To swap it,
drop a new image into `public/assets/` and point `site.portrait` at it in
`src/data/site.js`:

```js
portrait: '/assets/portrait.jpg',
```

Use any supported format (jpg/png/webp). The image is framed with rounded
corners and `object-cover`, so any reasonable aspect ratio works.

## Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── ThreeBackground.jsx
│   ├── Projects.jsx
│   ├── ProjectCard.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   ├── SectionHeading.jsx
│   └── Reveal.jsx
├── data/
│   ├── site.js
│   ├── projects.js
│   └── about.js
├── hooks/
│   ├── usePrefersReducedMotion.js
│   └── (in-view handled inside Reveal.jsx)
├── lib/
│   └── anime.js
├── App.jsx
├── main.jsx
└── index.css
```

## Notes

- The Three.js scene fully disposes geometries, materials, and the renderer on
  unmount, and cancels the animation loop — no memory leaks.
- All Anime.js animations respect `prefers-reduced-motion`.
