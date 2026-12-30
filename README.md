# Krushna Patil — Personal Portfolio

Personal portfolio website for **Krushna Patil** (*Developer · Designer · Creative Thinker*), built with React, Vite, Framer Motion, Lucide React, React Router, and modular CSS3.

## Features

- **Soft-Pastel Light & Dark Modes**: Custom light/dark theme tokens with `localStorage` persistence, `prefers-color-scheme` awareness, and zero-flash startup script in `index.html`.
- **Verified Resume & Asset Integration**:
  - Uses verified education, skills, projects, hackathon honors, leadership roles, and competitive programming metrics from `Resume/Krushna Patil.pdf`.
  - Features actual profile photography (`Profile/`), Canva graphics (`Canva designs/`), and Figma UI/UX work (`Figma/`).
  - Direct resume download served from `public/Krushna_Patil_Resume.pdf`.
- **Interactive Portfolio Experience**:
  - Native `<dialog>` lightbox for the Creative Work & Design Gallery with `All`, `Canva`, and `Figma` filters, keyboard arrow navigation, zoom toggle, and original aspect-ratio preservation.
  - Native `<dialog>` project overview modal and accessible mobile navigation drawer.
  - Scroll progress bar, active section highlighting, back-to-top button, custom 404 route, and `prefers-reduced-motion` support.
  - Accessible contact form with post-interaction validation and `mailto:` composition.

## Project Structure

- `src/data/portfolioData.js` — Central configuration for personal info, contact details, social links (including the editable LinkedIn placeholder), coding profiles, skills, projects, achievements, leadership, and gallery items.
- `src/styles/tokens.css` & `src/styles/global.css` — Light/dark soft-pastel design system, typography, and layout primitives.
- `src/components/` — Modular section and UI components (`Navbar`, `Hero`, `About`, `Skills`, `Projects`, `Achievements`, `Leadership`, `CodingJourney`, `DesignGallery`, `Contact`, `Footer`, `ScrollProgress`, `BackToTop`).
- `public/Krushna_Patil_Resume.pdf` — Downloadable resume PDF.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Customization

- **LinkedIn URL**: Set `contactInfo.social.linkedin` in `src/data/portfolioData.js`.
- **CodeCore Screenshots**: Add screenshots to `src/assets/` and attach `screenshot` to the `codecore-website` item in `src/data/portfolioData.js`.
"# Portfolio" 
