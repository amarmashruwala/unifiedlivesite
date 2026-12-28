# Content and design guide

## Publishing a change

Edit the records in src/data/site.ts. Each line represents one page. Its eight fields are separated by vertical bars, in the following order.

1. Stable path segment within its section
2. Page title
3. Image basename in public, without the file extension
4. Opening customer outcome
5. Capabilities separated by commas and spaces
6. Engineering approach
7. Handover or field test
8. Related solution IDs separated by spaces

Use the existing stable IDs when editing titles. If an ID changes, check related records, familyIds, guides, named links, the Finder and metadata. The families contain three solutions each. Their order also sets the order of the workflow examples in src/app/[...slug]/page.tsx. Keep the vendor category lists, technology records and explorer icons in matching order. Check the corresponding reference when changing the article order. Additional technical guidance and article sections live in src/data/guides.ts. Edit src/data/company.ts and .env.example for configurable public facts.

The Finder converts a business challenge to a primary solution. It considers the environment, number of sites, checked disciplines, selected services and hosting preference for additional matches. The buyer can read each reason. The finder adds preset selections to a draft in the visitor’s email app. There is no contact form. Edit the office addresses and time zones in `src/data/company.ts`.

Use Australian English. Explain the customer problem and how to test the outcome. Verify the exact product edition, supported interfaces, licensing and hosting rights before making a specific deployment commitment. The ecosystem is illustrative. Never infer partnerships, guarantees or customer engagements. The management display uses synthetic data. No proprietary monitoring product is offered.

After editing, rebuild the site and preview. Run the tests in README.md and inspect both desktop and mobile screenshots. The route tests intentionally check 56 pages. Update that expectation only for an approved site map change.

## Design system

The UnifiedLive mark combines a blue and mint U with a central signal bar and a diagonal break in the right stem. The descriptor is “Workplace Technology & Managed Services”. Lead with “Connected technology. Intelligent operations.” and use “Designed to connect. Engineered to perform.” for the engineering team. Keep the capital U and L in UnifiedLive. Use the light logo file on light surfaces and the dark file on dark surfaces. The two logo files contain vector outlines. The icon uses the symbol alone. Review the artwork before release.

The hero shows a boardroom, operations centre, server room and desk area as a single floor. The labelled links and network path sit above a static image. Align the points in src/app/page.tsx if the image changes. The mobile layout puts the scene below the introduction and disables path movement. Reduced motion disables animation throughout.

Use the tokens in src/app/style.css. The main colours are midnight #051728, cyan #42BAFF, teal #45E7CD, action blue #065FAE, pale grey #F0F7F8 and white. Teal and cyan identify connections and highlighted states. DM Sans is served locally. The shared content width is 88% up to 1344 pixels. Keep real headings, native buttons and details controls. Check text contrast on both themes. Keep focus rings visible. Each tab button controls the corresponding panel in source order.

## Asset and licensing register

| Files | Origin and use |
| --- | --- |
| public/mark.svg, logo-light.svg, logo-dark.svg | Proposed original UL artwork and outlined DM Sans wordmarks for this project. Brand clearance remains a launch item. |
| public/workplace.webp | Midnight adaptation of the original generated architectural illustration created for UnifiedLive. The source PNG is retained in the working directory under generated_images. The compressed master is in the handover. |
| public/office.webp, studio.webp, team.webp, rack.webp, desk.webp, ops.webp, lobby.webp | Existing project imagery described in the original guide as generated illustrations. Use as representative environments. None documents a completed client project. |
| public/*-720.webp and social.jpg | Locally generated responsive variants and sharing artwork. Regenerate with npm run brand using the project masters. |
| public/dm.woff2 | Locally served DM Sans variable typeface. SIL Open Font License in public/font-license.txt. |
| Lucide icons | Supplied by lucide-react. See lucide-license.txt. |
| Platform references | Text examples only. No third-party vendor logos, customer logos or endorsements are included. |

## Case study template for future use

Keep this template unpublished until a client approves the copy and media. Record the authorised organisation name, sector, original operational problem, measured baseline, scope and constraints. Describe the alternatives, architecture, implementation, acceptance test and support model. State the measurement period and source for each result. Retain the release, quote approvals, asset credits and review date with the content owner.
