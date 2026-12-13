# Bashir Mouri — Research Homepage

Academic homepage for Bashir Mouri (security of machine learning in cyber-physical systems), served at https://bashirmouri.github.io/.

The page is a single page with these sections: About, Research Experience, Research Project, Publications & Reports, Teaching & Leadership, Other Projects, Contact.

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
	cv.pdf                    served at /cv.pdf
	figures/adv-patch-fig2.png  figure from the adv-patch-traffic-signs repo
src/
	components/
		ui.jsx                Section, Entry, Link, Bullets
		Navbar.jsx
		About.jsx             bio, buttons, skills line
		Research.jsx          Research Experience + Research Project
		Publications.jsx
		Teaching.jsx
		OtherProjects.jsx
		Contact.jsx
	pages/Home.jsx            section order
	index.css
	main.jsx
index.html                  title, meta description, Open Graph tags
```

## Updating Content

- Text lives in the component for each section in `src/components/`.
- To update the CV, replace `public/cv.pdf` (keep the file name) and rebuild.
- Keep numbers consistent with the CV and the technical report.
- Do not add the UM6P internship report to this repository: it is available on request only.

## Deployment

The site is served by GitHub Pages from the `docs/` folder. Run `npm run build` (which writes to `docs/`), then commit and push the updated `docs/` folder.
