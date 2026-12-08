# Rajvi Zala

[Live portfolio](https://rajvizala.vercel.app)

The site uses Next.js App Router, React, TypeScript, and Lucide icons. The homepage introduces Rajvi’s work, experience, education, and public GitHub activity. Each project has a shareable page under `/projects`.

## Local development

Run `npm ci` and `npm run dev`, then visit http://localhost:3000. Before publishing, run `npm run lint` and `npm run build`. Use `npm start` to check the production build locally.

## Updating the site

- Edit project copy, links, and cover names in `lib/work.ts`. Each project automatically appears in the grid, project navigation, and sitemap.
- Edit contact details, education, and skills in `lib/data.ts`. The same file holds the LinkedIn experience timeline and summaries.
- Replace `public/resume.pdf` and `public/resume-software.pdf` when the AI and software engineering résumés change.
- Keep project artwork in `public/`. The social preview is `public/social.jpg`.
- The GitHub feed works without credentials. An optional server-side `GITHUB_TOKEN` raises the request limit. The query is restricted to public pull requests. If GitHub is unavailable, visitors can still follow the profile link.

The existing Vercel project tracks the GitHub main branch for production. If the primary domain changes, update the live link above and `siteUrl` in `lib/site.ts`. The canonical links, social previews, sitemap, and robots file all use that address.

## Motion and interaction

The hero loads a procedural WebGL 2 trefoil from `lib/knot.ts` when it enters the viewport. Drag, tap, or use the arrow keys to rotate it. Home and the reset button restore the starting view. Vertical touch scrolling and pinch zoom remain native. Browsers without WebGL use the interactive poster.

When testing changes, check mouse dragging, horizontal touch dragging, vertical swipes over the sculpture, keyboard rotation, reset, and the no-WebGL fallback. With reduced motion enabled, direct rotation stays available while momentum, scroll rotation, and entrance effects stop. Check deep links and keyboard focus with and without motion.
