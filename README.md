# Kelechi Alexander Ugoh portfolio

The personal portfolio of creative technologist Kelechi Alexander Ugoh, published under the name **Thunderboy**.

The visual direction brings the original portfolio's atmospheric background, centered layouts, and soft glass surfaces together with the Thunderboy wordmark, typography, and yellow accent.

## Stack

- Next.js 15 App Router
- React 19 and TypeScript
- Tailwind CSS
- Project content in the repository, with Sanity for additions
- A contact form that sends through Resend

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

Create `.env.local` with the services used by your environment. Keep values out of Git.

```text
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=
NEXT_PUBLIC_SANITY_API_VERSION=
RESEND_API_KEY=
```

The Sanity project has public development fallbacks in `src/sanity/lib/client.ts`. The contact form sends through Resend. Without `RESEND_API_KEY`, local development pretends to send and a live site shows the failure message with the visitor's text kept. Until a domain is verified in Resend, email reaches only the address that owns the Resend account, so that account must use the public email in `src/data/site.ts`.

## Useful commands

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

## Content model

Public projects live in `src/data/portfolio.ts`, in display order and grouped as client and collaborator work, products, security, or experiments. Preview images are pre-sized WebP files in `public/projects/previews`.

A new project added in Sanity appears under Experiments. Titles already in the file, or listed in `HIDDEN_PROJECT_IDS`, are skipped. Support claims and metrics before publishing them.

## Brand assets

Canonical web assets live in `public/brand`. Preserve SVG view boxes, aspect ratios, and the transparent strike in the Thunderboy wordmark and Junction. Font licence files are included beside the font binaries.

## Release boundary

Local validation does not publish the website. Deployment, domain changes, repository pushes, and production environment-variable changes require a separate release action and verification pass.

## Editorial project order

Home and Work use the same order from `mergeProjects`. This is an editorial assessment of the real preview captures and repository-backed scope descriptions, not measured usage or performance. CineChive leads for its catalogue, archive, journal and backup workflow; DRAWN follows for its distinctive focused picker; TheGriot adds a distinctive interactive globe; AlienMint shows broader technical scope but retains its simulation/testnet limitations. Dumami Hair, DirDeo and Ace-in-art demonstrate visual direction; Kan Powers demonstrates a clear enquiry workflow; ThunderWeather, Shopper, TaxAble and ThunderSpace follow. Unverified checkout, transactions and tax correctness are not treated as proven functionality.

## Dependency risk disclosure

The previous dependency review recorded 28 advisories (1 critical, 13 high, 14 moderate) on Next.js 15.5.27. The critical advisory is in the transitive Sanity CLI `decompress` chain; deployed runtime exposure has not been fully proven. This focused presentation release does not resolve that dependency backlog and must not be described as vulnerability-free.
