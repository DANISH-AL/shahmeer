# All Hands

A fictional portfolio for Sam Avila, built with the Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4 and Lenis.

## Run locally

Use Node.js 22.18+ or 24, with npm.

```sh
npm ci
npm run dev
```

Open [the portfolio](http://localhost:3000/templates/allhands/). The development route is `/templates/allhands/`. The standalone static export also serves it at the root.

```sh
npm test
npm run typecheck
npm run build
```

Serve the contents of `out/` from an HTTP origin. All the photos, work samples and the Special Gothic variable font are local. The runtime has no third-party asset requests or video.

## Make it yours

All paths below are relative to `src/app/(allhands)/`.

- Replace the demo identity and placeholder links in `profile.ts`. Use an IANA zone such as `America/Los_Angeles`. The time updates on minute boundaries. Contact and full-record links open a mail draft.
- Edit `team.ts` for names, roles, props and tools. Keep six stable IDs so that the images, arms and work credits continue to match.
- Replace the fictional jobs and school in `record/Record.tsx`. Edit the entries in `work/projects.ts`. The first two are featured. Add a project’s optional `url` to show its visit button.
- Tune the choreography in `lineup/geometry.ts` and `work/projects.ts`. The adjacent tests run without a DOM. The no-script version shows the initial photograph and the full project list. The reduced-motion version cuts directly between still frames.
- Image pairs live in `public/templates/allhands/` at the project root. Keep the 950 × 2510 registration box for every full-size figure. The smaller files are responsive variants. The name card stays blank so the name can be set in live type.
- The six original 1300 × 929 HTML artboards are in `work/screens/`. The website uses their prebuilt AVIF and WebP captures. To reproduce them separately, use the instructions in `capture.cjs` with Playwright, Chromium and sharp on a graphics workstation. These optional capture tools are unnecessary for running or building the portfolio.

To integrate into a different Next.js project with an existing root layout, copy the route group and public asset folder. In the copied group layout, keep the stylesheet import and render the children without a second html or body element. Ensure the host has the Tailwind v4 PostCSS plugin and Lenis. The standalone export helper is only needed to add the root entry point.
