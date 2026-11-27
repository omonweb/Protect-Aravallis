# Save Aravalli — Citizen Campaign Platform

A high-performance public campaign and citizen archive platform built for the Supreme Court Aravalli Matter ahead of the High-Powered Committee (HPC) November 30, 2026 deadline. Features dual action channels: an email-driven citizen appeal pipeline to the HPC and a WhatsApp-driven 10-second geotagged citizen video dispatch archive.

## Tech Stack

- **Framework:** Next.js `16.4.6` (App Router, Turbopack, React 19, TypeScript strict mode)
- **Styling:** Tailwind CSS v4 (CSS-first `@theme` design tokens in [globals.css](file:///c:/Users/arora/Desktop/save-aravalli/src/app/globals.css))
- **CMS & Studio:** Sanity v6 embedded at `/studio` (`next-sanity`, `@sanity/image-url`, `@sanity/vision`)
- **Carousels & Media:** `embla-carousel-react`, `qrcode.react`, HTML5 `<video>` first-frame preview pipeline
- **Testing:** Vitest v5 unit test suite

---

## Prerequisites

- **Node.js:** `v20.x` or later (LTS recommended)
- **Package Manager:** `npm` (npm-only; do not use `pnpm`, `yarn`, or `bun`)

---

## Local Development & Commands

```bash
# 1. Install dependencies
npm install

# 2. Run local development server (starts on http://localhost:3000)
npm run dev

# 3. Run Vitest unit tests (validators & revalidation webhook)
npm run test

# 4. Run TypeScript type check
npx tsc --noEmit

# 5. Run ESLint code quality checks
npm run lint

# 6. Create optimized production build
npm run build

# 7. Start production server locally
npm run start
```

*(On Windows PowerShell, use `npm.cmd` / `npx.cmd` if execution policies restrict standard script wrappers.)*

---

## Environment Variables (`.env.local`)

Create a `.env.local` file in the project root:

| Variable | Required | Description | Example |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Yes (for Live CMS) | Sanity Project ID from sanity.io/manage | `a1b2c3d4` |
| `NEXT_PUBLIC_SANITY_DATASET` | Yes (for Live CMS) | Sanity dataset name | `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | No (defaults to `2024-03-01`) | Sanity API query version | `2024-03-01` |
| `SANITY_API_READ_TOKEN` | No | Sanity viewer token for private datasets / drafts | `sk...` |
| `SANITY_REVALIDATE_SECRET` | Yes (for Live CMS) | Shared webhook secret for `/api/revalidate` | `your-secret-token` |

---

## Mock Mode vs. Live Sanity Mode

The platform is architected with a seamless offline fallback:

1. **Mock Mode (Default when unconfigured):**
   - If `NEXT_PUBLIC_SANITY_PROJECT_ID` or `NEXT_PUBLIC_SANITY_DATASET` is unset or blank, the app runs completely standalone using local mock data ([src/lib/cms/mockData.ts](file:///c:/Users/arora/Desktop/save-aravalli/src/lib/cms/mockData.ts)).
   - Seeded with the 4 Aravalli states (`Delhi-NCR`, `Haryana`, `Rajasthan`, `Gujarat`), 12 partner NGOs, 10 redacted HPC appeal snapshots, 15 citizen voices, 3 demo videos, and 4 sample protest posters.
   - A dismissible top banner informs developers that Mock Mode is active.
   - Navigating to `/studio` displays the obsidian Mock Mode setup guide with setup instructions.
2. **Live Sanity Mode:**
   - Once environment variables are supplied, `getCampaignData()` automatically switches to live GROQ queries cached with Next.js tag `"campaign-data"`.
   - The embedded Sanity Studio at `/studio` activates for live content management with zero code changes.

---

## Project Structure Overview

```
save-aravalli/
├── src/
│   ├── app/
│   │   ├── api/revalidate/route.ts   # On-demand tag revalidation webhook
│   │   ├── studio/[[...tool]]/       # Embedded Sanity Studio route
│   │   ├── layout.tsx                # Root layout & font configurations
│   │   ├── page.tsx                  # Server component campaign page
│   │   └── globals.css               # Design tokens & open-zero typography
│   ├── components/
│   │   ├── appeals/                  # Appeal carousel, grid & lightbox modal
│   │   ├── layout/                   # Sticky navbar & mobile obsidian drawer
│   │   ├── posters/                  # Sample poster modal & vector graphics
│   │   ├── sections/                 # 5 single-page narrative sections
│   │   ├── ui/                       # Mock banner, toast, hairline marks
│   │   └── video/                    # Video lightbox & error boundary
│   ├── lib/
│   │   ├── cms/                      # Client, queries, types, validators & mock
│   │   └── sanity/                   # Sanity schema definitions & config
├── public/mock/                      # Offline mock videos, SVGs, and PDFs
├── docs/                             # Architecture, Admin, and Deployment SOPs
└── vitest.config.ts                  # Vitest runner configuration
```
