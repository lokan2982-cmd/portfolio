# N. Lokesh — Executive Portfolio Website

A production-ready, responsive executive portfolio website for **N. Lokesh** (`Natarajan Lokesh`), Senior Production Planning & Control (PPC) & Manufacturing Leader with 19+ years of experience across automotive and semiconductor manufacturing.

## Tech Stack

- **React 18** + **TypeScript** + **Vite 6**
- **Tailwind CSS 3** (Dark & Light theme via CSS variables & `dark` class strategy)
- **Framer Motion** (subtle scroll reveals, transitions, `prefers-reduced-motion` support)
- **Recharts** (strictly verified before/after OEE chart & documented impact bar chart)
- **Lucide React** icons
- **React Hook Form** + **Zod** validation
- **React Router DOM** (dedicated project & case study detail pages)
- **WebP** optimized local image assets

## Project Structure

```text
public/
  images/
    profile/        # lokesh-profile.webp (real uploaded portrait), lokesh-about.webp
    hero/           # automotive-manufacturing.webp
    expertise/      # 6 competency visuals
    experience/     # 5 company facility visuals
    projects/       # predictive-maintenance.webp, manufacturing-quality.webp
    achievements/   # industrial-automation.webp, manufacturing-leadership.webp
    certifications/ # Place verified certificate scans here
    gallery/        # Place additional authorized photos here
  documents/
    N-Lokesh-Resume.pdf
  favicon.svg
  robots.txt
  sitemap.xml
src/
  components/       # All 17+ modular portfolio sections & UI components
  pages/            # Home, ProjectDetails, CaseStudyDetails, NotFound
  data/             # Centralized factual data files (single source of truth)
  hooks/            # useTheme, useActiveSection
  App.tsx
  main.tsx
  index.css
```

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Updating Professional Information

All resume data is centralized inside `src/data/`:

- `src/data/profile.ts` — Name, contact info, LinkedIn/GitHub URLs, hero copy, mission, focus areas.
- `src/data/experience.ts` — Career timeline, responsibilities, achievements, dates.
- `src/data/skills.ts` — Core competencies and categorized technical skills.
- `src/data/achievements.ts` — Verified KPI counters, OEE before/after data, impact metrics.
- `src/data/projects.ts` — AI/ML project details and Manufacturing Transformation case studies.
- `src/data/certifications.ts` — Certifications, verification notes, and optional `certificateFile` paths.
- `src/data/education.ts` — Academic qualifications and ongoing professional development.
- `src/data/gallery.ts` — Gallery items and category filtering.

## Replacing Photographs & Certificates

1. **Profile Portrait**: Replace `public/images/profile/lokesh-profile.webp` with an updated portrait (4:5 portrait framing recommended).
2. **Resume PDF**: Replace `public/documents/N-Lokesh-Resume.pdf` with the latest resume file keeping the same filename.
3. **Certificates**: Upload verified scans to `public/images/certifications/` and set `certificateFile: '/images/certifications/<file>.webp'` on the corresponding entry in `src/data/certifications.ts`.
4. **GitHub URL**: Add the verified URL to `githubUrl` in `src/data/profile.ts` to activate GitHub links across the Hero, Contact, and Footer.

## Enabling the Contact Form Endpoint

Copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT` to a Formspree URL or serverless POST endpoint accepting JSON `{ name, email, company, phone, subject, message }`.

If `VITE_CONTACT_ENDPOINT` is not configured, the form clearly discloses that automatic delivery is disabled and offers a pre-filled `mailto:` draft to `lokesh2982@yahoo.co.in` — preventing any misleading success message.

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Framework Preset: **Vite** (`npm run build`, output directory `dist`).
4. Optional: add `VITE_CONTACT_ENDPOINT` and `VITE_SITE_URL` under Environment Variables.
5. `vercel.json` is already configured for SPA routing and immutable image caching.
