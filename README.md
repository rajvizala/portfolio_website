# Rajvi Zala

[Live portfolio](https://portfolio-website-ten-woad-80.vercel.app)

The site uses Next.js App Router, React, TypeScript, and Lucide icons. The homepage introduces Rajvi’s work, experience, education, and public GitHub activity. Each project has a shareable page under `/projects`.

## Local development

Run `npm ci` and `npm run dev`, then visit http://localhost:3000. Before publishing, run `npm run lint` and `npm run build`. Use `npm start` to check the production build locally.

## Updating the site

- Edit project copy, links, and cover names in `lib/work.ts`. Each project automatically appears in the grid, project navigation, and sitemap.
- Edit contact details, education, and skills in `lib/data.ts`. Experience summaries live in `components/ui/ExperienceCard.tsx`.
- Replace `public/resume.pdf` and `public/resume-software.pdf` when the AI and software engineering résumés change.
- Keep project artwork in `public/`. The social preview is `public/social.jpg`.
- The GitHub feed works without credentials. An optional server-side `GITHUB_TOKEN` raises the request limit. The query is restricted to public pull requests. If GitHub is unavailable, visitors can still follow the profile link.

The existing Vercel project tracks the GitHub main branch for production. If the primary domain changes, update the metadata base, sitemap, and robots URL.
