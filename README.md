# Synk IN

Milestone 1 is a public Next.js site. Open this folder in Antigravity or another editor.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open port 3000 locally. Run `npm run build` for the production build and `npm run check` for TypeScript checks after Next.js generates route types.

## Folder map

- `app/page.tsx` — homepage and feature previews
- `app/[slug]/page.tsx` — static feature, recruiter, and mascot story destinations
- `app/content.ts` — English feature content and labeled examples
- `components/` — navigation, FAQ assistant, icons, and product previews
- `public/` — generated Synkie artwork based on the supplied visual reference

## Deploy

Import the workspace into a Next.js host, select npm, and use `npm run build`. For a standalone Node deployment, copy `public` and `.next/static` into `.next/standalone` at `public` and `.next/static`, then run `node .next/standalone/server.js`. The public milestone requires no provider credentials.

## Product decisions and roadmap

- The Loop is the public name for verified, pseudonymous discussions. The homepage follows the latest headline supplied in chat.
- The FAQ assistant answers preset questions from the public product copy. Event, credential, discussion, and booking examples are illustrative. The public site has no signup or booking backend.
- The next hiring milestone covers employer verification, candidate discovery opt-in, evidence-based matching, invitation states, booking, interviewer reassignment, and concurrency tests.
- Subsequent milestones cover event review and ticketing, student verification and moderation, card redemption, and mobile APIs. Add vendor credentials, launch reviews, and provider integrations as those workflows are implemented.
- Capacity remains unmeasured. Define traffic mix and latency targets, then independently load-test public reads, sign-in, booking writes, and background jobs before making capacity claims.
