# Bashir Mouri — Research Homepage

Academic homepage for Bashir Mouri (security of machine learning in cyber-physical systems), served at https://bashirmouri.github.io/.

The page is a single page with these sections: About, News, Research Experience, Research Project, Publications & Reports, Teaching & Leadership, Other Projects, Contact.

**Stable URLs (linked from applications, do not rename):** `/` and `/cv.pdf`.

## Tech Stack

- React
- Vite
- Tailwind CSS

## Getting Started

### Prerequisites

- Node.js (LTS)
- npm

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```
public/
	cv.pdf                      served at /cv.pdf
	figures/adv-patch-fig2.png  figure from the adv-patch-traffic-signs repo
src/
	index.css                   design tokens (light + dark) and base styles
	navigation.js               section ids, nav items, profile links, email addresses
	useActiveSection.js         which section is being read (nav highlight)
	components/
		ui.jsx                Section, Card, EntryHeader, ButtonLink, Link, Bullets, StatGrid, Figure, Tags
		Sidebar.jsx           identity, links, section nav (sticky on desktop)
		MobileHeader.jsx      sticky header + accessible menu below the lg breakpoint
		About.jsx, News.jsx, Research.jsx, Publications.jsx, Teaching.jsx, OtherProjects.jsx, Contact.jsx
	pages/Home.jsx              layout and section order
index.html                    title, meta description, Open Graph tags, fonts
tailwind.config.js            maps Tailwind colors to the tokens
```

## Design System

- **Colors are semantic tokens** (`--background`, `--surface`, `--foreground`, `--muted-foreground`, `--primary`, `--accent`, ...) defined as HSL in `src/index.css`, with a dark theme that follows the visitor's system setting. Components use the token names (`bg-surface`, `text-muted-foreground`), never raw colors.
- **Palette:** deep blue primary (trust, technology) with its complement, amber, as a sparing accent for markers and indicators. Every text/background pair meets WCAG AA (4.5:1) in both themes; borders and focus rings meet 3:1. Re-check contrast after changing a token.
- **Type:** IBM Plex Sans (400/500/600) for text, IBM Plex Mono for metadata (dates, labels, tags). Body text is 16px or larger.
- **Variants, not overrides:** buttons (`primary`, `secondary`) and other building blocks live in `src/components/ui.jsx`.
- **Accessibility:** skip link, visible focus rings, 44px touch targets on mobile, a disclosure menu with `aria-expanded` and Escape to close, `aria-current` on the active nav item.
- **Motion:** short transitions on color/opacity/transform only; scroll smoothing and the intro fade are disabled for visitors who prefer reduced motion.

## Updating Content

- Text lives in the component for each section in `src/components/`.
- To update the CV, replace `public/cv.pdf` (keep the file name) and rebuild.
- Keep numbers consistent with the CV and the technical report.
- Do not add the UM6P internship report to this repository: it is available on request only.

## Deployment

The site is served by GitHub Pages from the `docs/` folder. Run `npm run build` (which writes to `docs/`), then commit and push the updated `docs/` folder.
