# Leo Labs - Systems & Backend Portfolio

Portfolio and project showcase for **[leolabs.com.et](https://leolabs.com.et)**.
Small useful software by Leo, built in Addis Ababa: BeatVeil for Android, RegDigest, and focused tools that stay out of the way.

Built with **Vite + React 19 + TypeScript + Tailwind CSS 4 + Motion**, deployed on **Vercel**.

## Visual direction

The site uses a warm print-poster language inspired by the BeatVeil Android app:

- Paper `#F2E9D8`, ink `#1B1714`, vermilion `#E5432A` (deep `#C5301B` behind primary button labels for AA contrast), cobalt `#2A3FBF`, mustard `#F0B323`.
- Chunky Young Serif display headlines, readable Atkinson Hyperlegible body copy, DM Mono labels and terminal text.
- Thick ink outlines, hard offset shadows, stamped pills, dashed rules, paper grain, and no soft gradients.
- Interactive sound dial, print project cards, a local guest terminal, and real download links.
- Responsive mobile layout with 44px tap targets and no horizontal page overflow.

## Stack

| Layer | Technology |
| --- | --- |
| Framework | React 19 |
| Build tool | Vite 8 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`) |
| Animation | Motion (`motion/react`) |
| Icons | Lucide React |
| Deployment | Vercel static SPA |

## Project structure

```text
.
├── index.html              # HTML entry, Google Fonts, print-style metadata
├── vite.config.ts          # Vite + Tailwind plugin + PWA manifest
├── vercel.json             # SPA rewrite and APK download headers
├── package.json
├── public/
│   ├── downloads/          # Signed BeatVeil APK downloads
│   ├── projects/           # Project banner artwork
│   └── icons/              # Print-style app icons
└── src/
    ├── main.tsx            # React root mount
    ├── App.tsx             # Page composition
    ├── index.css           # Theme tokens, print utilities, animations
    ├── types.ts
    ├── lib/
    │   ├── clipboard.ts    # Clipboard copy helper
    │   └── project.ts      # Project CTA and tone helpers
    ├── data/
    │   ├── projects.ts     # App entries and architecture notes
    │   └── techStack.ts    # Stack ledger data
    └── components/
        ├── Navbar.tsx
        ├── Hero.tsx
        ├── SignalOrb.tsx
        ├── PrintKit.tsx
        ├── ProjectShowcase.tsx
        ├── ProjectCard.tsx
        ├── ProjectArtwork.tsx
        ├── ProjectDetailModal.tsx
        ├── TechStackMatrix.tsx
        ├── TerminalWidget.tsx
        ├── AboutSection.tsx
        ├── ContactSection.tsx
        └── Footer.tsx
```

## Downloads

BeatVeil is served from this site:

- Page: `https://leolabs.com.et/`
- APK: `https://leolabs.com.et/downloads/beatveil-1.0.2.apk`

`vercel.json` sets the APK content type and attachment header. The file in `public/downloads/` is the signed release build; do not edit it in place.

## Local development

Prerequisites: Node.js 20+

```bash
# Install dependencies
npm install

# Run dev server on http://localhost:3000
npm run dev

# Typecheck
npm run typecheck

# Production build (output in dist/)
npm run build

# Preview the production build
npm run preview
```

## Deployment (Vercel)

This project auto-detects as **Vite** on Vercel.

Build settings:
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

Custom domain `leolabs.com.et` is configured in the Vercel project settings under Domains.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run start` | Preview production build on port 3000 |
| `npm run preview` | Preview production build |
| `npm run clean` | Delete `dist/` |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npm run lint` | Alias for typecheck |

## License

Copyright Leo Labs. All rights reserved.
