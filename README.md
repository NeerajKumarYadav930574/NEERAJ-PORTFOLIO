# Neeraj Kumar Yadav — Personal Portfolio

A modern, responsive personal portfolio built with **React**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**.

## Highlights
- **Minimal `N` Circular Iris Loader** — thin neon-lime ring opening outward into the landing hero.
- **Editorial Hero (`HI, I'M / NEERAJ YADAV`)** — responsive multi-device layout (`mobile`, `tablet`, `laptop`, `desktop`) with transparent cutout portrait.
- **`From Idea / to Product.` Showcase** — edge-faded horizontal marquee of custom project mockups.
- **Selected Work (8 Projects)** — frosted glass folder-tab cards with hover cursor spotlight and full case study modals (including live Vercel demos & GitHub links).
- **Capabilities & Skills** — interactive numbered rows with hover thumbnail previews.
- **Process Journey** — deep emerald section with a starting Location Pin and scroll-drawn glowing neon-lime SVG ribbon flowing seamlessly into About Me.
- **About & Interactive ID Lanyard** — hanging glossy portrait card over an animated emerald-lime aura.
- **Floating Tilted `resume.pdf` Card** — opens a clean printable/downloadable Resume Modal.
- **Highlights, Notched FAQ, Giant Cycling CTA & Dot-Matrix Footer** — cursor-reactive LED particle `neeraj` canvas wordmark.
- **Light & Dark Theme Toggle** — persisted in `localStorage` with zero reload flash.
- **Live Touches** — real-time IST clock, live GitHub public repo/follower fetch, magnetic lime cursor, scroll progress hairline, and corner AI portfolio assistant.

## Run Locally
```bash
npm install
npm run dev
```

## Build for Production
```bash
npm run build
npm run preview
```

## Structure
- `src/sections/` — modular page sections (`HeroSection`, `IdeaShowcaseSection`, `ProjectsSection`, `CapabilitiesSection`, `AboutSection`, `ResumeSection`, `HighlightsSection`, `FaqSection`, `CtaSection`, `GalleryMarquee`, `FooterSection`)
- `src/components/` — reusable UI & motion components (`LoaderScreen`, `GooeyNavbar`, `FolderProjectCard`, `ProjectModal`, `ProcessJourney`, `LanyardCard`, `ResumeModal`, `ContactModal`, `AssistantWidget`, `DotMatrixWordmark`, `CustomCursor`, `BrandMark`)
- `src/data/portfolioData.js` — single source of truth for profile, projects, skills, highlights, FAQs, and resume data
- `public/images/` — studio portrait & custom project mockups
