# UnifiedLive

**Workplace Technology & Managed Services**

Connected technology. Intelligent operations.

This root application is the UnifiedLive Next.js website. Earlier brand concepts and internal materials remain outside this repository.

A 56-page workplace technology website in Australian English. The Next.js App Router renders the content as static pages. The contact endpoint and delivery worker require a Node runtime. The portable preview is for design and content review.

## Review the site

After installing dependencies, run `npm run build` and `npm run preview` to generate **UnifiedLive_Preview.html**. Open it in a browser. Navigation, the architecture diagram, the solution finder and comparisons run locally. The contact page lists both offices and opens the visitor’s email app. The solution finder can prefill an email draft.

## Set up locally

Use Node 22.19+ or a newer compatible LTS version and npm. This project was tested with Node 26.13.1. From the project root run the following commands.

    npm ci --legacy-peer-deps
    npm run dev

Open http://localhost:3000. No credentials, database or paid services are needed to review the site. Leave ENQUIRY_LIVE off. The public site has no enquiry form. Leave the unused delivery endpoint disabled. Development and unconfigured builds disable outbound delivery. The URL and verified business information are configured at build time through .env.local or hosting environment variables. Copy .env.example when needed. Keep .env.local private.

## Build and test

    npm run lint
    npm run build
    npm run preview
    npm test
    npm run qa

Build runs the TypeScript checks. Preview regenerates the linked preview folder and the single HTML file from the build. The test suite checks all preview routes, endpoint validation, duplicate handling, encrypted storage, recovery and deletion using local PostgreSQL through PGlite. A simulated failure intentionally prints a review alert.

QA starts the production build on loopback port 3743. It uses installed Google Chrome through Playwright, axe-core and Lighthouse. No real customer data is needed. It writes screenshots and results in docs. Run only against a build with delivery disabled. For the SEO test, build first with SITE_URL=http://127.0.0.1:3743. With no site URL the crawler policy intentionally disallows indexing. Replace the temporary URL and rebuild before deployment. Start the production server separately with npm start if required.

## Handover

- [Launch checklist](BUSINESS_CONFIGURATION.md)
- [Deployment and delivery](docs/Operations.md)
- [Content, design system and asset register](docs/Guide.md)
- [Verification report](docs/Validation.md)
- [Desktop review](docs/home-1440.jpg) and [mobile review](docs/home-390.jpg)

Only files in public are intended for direct web access. Never serve the repository root, private portfolio, standalone review file, QA artefacts or source archives as a public directory.
