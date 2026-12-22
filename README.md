# Muhammad Mohsin Raza | Textile manufacturing and data analytics

A Next.js portfolio featuring interactive carpet manufacturing dashboards, a mini-ERP demonstration, apparel case studies and a career timeline. All calculations run in the browser. The demonstrations use fictional orders and simulated mill data. The brand strip describes textile and carpet experience and the timeline lists employers.

## Development

Use Node.js 24 with npm. Run `npm ci`, then `npm run dev` and open http://localhost:3000. Run `node --test tests/mill.mjs`, `npm run lint` and `npm run build` before deploying. No API keys are required.

## Interactive sections

- `src/data/mill.ts` generates sample data. The planning view varies scheduled hours per loom and accounts for changeovers. The operations view compares output to an independent 20-hour baseline. Quality counts one primary defect per rejected roll. Ratios use totals across the selected scope.
- `src/components/sections/Dashboards.tsx` implements charts, loom and period filters, CSV export, expanded view and keyboard controls. Use #planning, #operations and #quality to link directly to each view.
- `src/components/sections/Scenario.tsx` lets visitors change order size, loom hours and efficiency, model downtime recovery and test first-pass yield targets. Each view has an example and a reset. Extra orders are distributed across the selected days. The overall capacity gap nets spare days against overloaded days. Always check due dates before reallocating orders. Recovered minutes are capped at actual stop time on each loom. Defect prevention rounds down to complete rolls per defect type. CSV files include the selected assumptions.
- `src/components/sections/Systems.tsx` demonstrates five workflows for three simulated carpet orders. Allocation cannot drop below completed area. Each order can be reset. Refreshing the page clears changes. No order, staffing or stock information is sent to a server.
- These sample applications illustrate the author's experience. The site does not run AI inference or connect to any company system.

## Maintenance

Edit public links and availability in `src/data/site.ts`, case studies and career history in `src/data/portfolio.ts`, and headline numbers in `Hero.tsx`. Update the CV at `public/resume.pdf`. The build reads the document date and page count. The contact form opens an email draft for the visitor to review.

The fiber and carpet illustrations are generated artwork. Nike and Adidas marks are from Simple Icons. The [Levi’s logo](https://commons.wikimedia.org/wiki/File:Levi%27s_logo.svg) is from Wikimedia Commons. Marks belong to their respective owners.

## Portrait and identity

The profile uses a lightweight WebP portrait with a separate full-resolution JPEG for the expand link. The studio portrait was created with AI from the supplied photograph and upscaled to 3277 × 4096. The bilingual Al Hayat logo was reconstructed with AI from the supplied small image. Replace `public/alhayat.webp` if an official master becomes available. The [Saudi Council of Engineers logo](https://www.sce.gov.sa/style%20library/SCEInternet/images/logo.svg) comes from its website. The University of the Punjab crest comes from the university’s [affiliation rules](https://pu.edu.pk/images/affiliated-colleges/Affiliation-Rules-Regulations.pdf).

See [deployment instructions](DEPLOY-GUIDE.md).
