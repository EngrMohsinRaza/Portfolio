# Muhammad Mohsin Raza | Portfolio

A one-page Next.js portfolio about industrial engineering, manufacturing operations and production analytics. Visitors can follow three links on the gear illustration to explore real projects, compare indexed results, review career milestones and download the CV.

## Local development

Use Node.js 24 and npm. In the project directory run `npm ci`, then `npm run dev`. Open http://localhost:3000. No API key is needed.

Before release run `npm run lint`, `npm run build` and `npm start`. Check the desktop and mobile menus, each case study, the career timeline, the CV links and the email draft.

## Updating the site

- Edit the title, availability, public links and email settings in `src/data/site.ts`. The default contact form opens the visitor’s mail app. Visitors review and send the draft themselves.
- Edit project results and employment history in `src/data/portfolio.ts`. Each chart starts at 100. A 10% reduction should use an ending value of 90. Keep the order of the three projects in sync with the links on the assembly.
- Find the introduction and four headline metrics in `src/components/sections/Hero.tsx`. Credentials are in `src/components/sections/About.tsx`.
- Replace `public/resume.pdf` to update the CV. The build reads the PDF page count and document date unless overridden in the site settings.
- The new gear and loom artwork are illustrative. The files live in `public`, alongside the 1200 × 630 social card. Update the card when the headline changes.
- Edit the design in `src/app/globals.css`. Fonts are served from the site. Metadata and structured data live in `src/app/layout.tsx`.

See [the deployment guide](DEPLOY-GUIDE.md) before syncing the GitHub repository.
