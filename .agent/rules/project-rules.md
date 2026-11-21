# Save Aravalli — Antigravity Workspace Rules

These rules are binding across all phases, tasks, and bug-fix loops. Never deviate without explicit user approval.

## 1. Locked Tech Stack
- **Framework:** Next.js `16.4.6` (App Router, `src/` directory) + React 19 + TypeScript (`strict: true`).
- **Package Manager:** `npm` only. Do not use `pnpm`, `yarn`, or `bun`.
- **Styling:** Tailwind CSS v4 (CSS-first `@theme` config in `src/app/globals.css`).
- **UI & Media Utilities:** `lucide-react`, `embla-carousel-react`, `qrcode.react`.
- **CMS & Admin Panel:** Sanity embedded Studio at `/studio` (`next-sanity`, `sanity`, `@sanity/image-url`, `@sanity/vision`).
- **Testing:** `vitest` (unit tests) + Antigravity built-in browser verification.
- **Strict Channel Separation:**
  - **10-Second Citizen Videos (`#participate`):** **WhatsApp-only** (`wa.me` + Desktop QR code). Do NOT add email/mailto video submission options.
  - **Citizen's Appeal to the HPC (`#appeals`):** **Email-only** (pre-filled Gmail Web compose URL + pre-filled `mailto:` URL, with HPC in `To` and Save Aravalli in `CC`).
- **Forbidden:** Do NOT install or wire YouTube embeds, Cloudinary, Mux SDKs (yet), custom backend forms/databases, third-party auth systems, or a "How You Can Help?" section (explicitly excluded for V1).

## 2. Design Reference & Prototype Cleanup Rules
- `design-reference/approved-mockup.jsx` is the **visual ground truth** for layout, spacing, color palette, sharp `0px` architectural corners (`rounded-none`), 1px hairline borders, copy structure, and section order.
- **STRIP OUT all prototype simulator chrome:** Do NOT build the top `Desktop / Mobile 390px` toolbar, the fake 390px phone bezel container, `idPrefix` hacks, inline `<style>` Google Font `@import`, fake `setInterval` video timers, hardcoded QR SVG matrices, or toast-only placeholder buttons. Build real responsive Tailwind CSS breakpoints (`sm:`, `md:`, `lg:`).
- **Exact Design Tokens (isolate as CSS variables in `src/app/globals.css`):**
  - `--bg-paper: #F4F1EA`
  - `--bg-stone: #EAE5DA`
  - `--bg-sheet: #FFFFFF`
  - `--ink-obsidian: #121311`
  - `--accent-terracotta: #C2411D` (hover `#A63515`)
  - `--accent-forest: #1C4532` (hover `#143324`)
- **Typography (Open-Zero Legibility — CRITICAL):**
  - Load **only** `Barlow Condensed` (weights `700`, `800`) and `IBM Plex Sans` (weights `400`, `500`, `600`) via `next/font/google`.
  - **NEVER load `IBM Plex Mono` or any monospace font with dotted or slashed zeros.**
  - Implement `.font-label` using `IBM Plex Sans` with `text-transform: uppercase`, `letter-spacing: 0.12em`, `font-variant-numeric: tabular-nums`, and `font-feature-settings: "zero" 0` so every digit `0` renders cleanly open.
- **Exact Single-Page Section Order & Co-Equal Dual CTAs:**
  - **Sticky Navbar:** `SAVE ARAVALLI` masthead + 5 anchor links (`Coalition`, `Appeals`, `Voices`, `Participate`, `About`) + co-equal dual CTAs (`Send Appeal` `#1C4532` + `Send 10s Clip` `#C2411D` on Desktop; compact `Appeal` + `10s Clip` + menu button on Mobile; collapsible full-screen obsidian mobile drawer with `01–05` numbered links and stacked `Send Appeal to HPC` + `Send 10s Clip on WhatsApp`).
  1. **Hero (`#top`, `#121311`):** Topographic hairline backdrop, elevation cutoff aside (desktop), co-equal primary buttons (`Send Appeal to HPC` + `Send 10s Clip`) + secondary (`Watch Citizen Voices`), and 3-column hairline Fact Strip.
  2. **`01 / Coalition` (`#coalition`, `#EAE5DA`):** Associated NGOs & Organisations directly below the Hero (single-line directory: 3 cols desktop, 1 col mobile).
  3. **`02 / Citizen's Appeal to the HPC` (`#appeals`, `#F4F1EA`):**
     - Uncluttered action box displaying **both email IDs clearly upfront** (`TO · HPC` + `CC · Save Aravalli` with `KEEP IN CC` badge) and 1-click Copy buttons.
     - Two one-tap pre-filled launchers (`Open Pre-Filled in Gmail` + `Open Default Email App`) that auto-populate `To`, `CC`, `Subject`, and the appeal draft body.
     - Collapsed-by-default `Preview Draft Letter` drawer + `Copy Draft Text` button, followed by a single muted public-redaction consent line.
     - Horizontal `3:4` **Published Appeal Snapshots** Embla Carousel + collapsible/paginated **View All Citizen Appeals** grid (4 cols desktop / 2 cols mobile, `Load More Appeals`) + full-resolution obsidian **Appeal Lightbox Modal** with working **Zoom In (150%) / Reset (100%)** toggle and Prev/Next navigation.
  4. **`03 / Citizen Voices` (`#voices`, `#EAE5DA`):** CMS-driven Region Filter Tabs + 9:16 Featured Dispatches Embla Carousel + Paginated Archive Feed Grid (`Load More Voices`) + Obsidian Video Lightbox Modal.
  5. **`04 / Participate` (`#participate`, `#F4F1EA`):** 3-step WhatsApp-only Field Manual (01 Sample Posters + preview/download modal, 02 Android/iOS geotag video app cards + GPS lock 3-second tip + 3 playable 9:16 Demo Videos, 03 Pre-filled WhatsApp message with Copy button + `wa.me` CTA + Desktop-only dynamic QR code + consent notice).
  6. **`05 / Contacts & Channels` (`#about`, `#121311`):** Obsidian footer with About Us text and 4 clean channel rows (`Appeals CC Desk`, `WhatsApp Campaign Desk`, `Instagram`, `X (Twitter)`).

## 3. CMS, Media & Scaling Architecture
- **Mock-Data Fallback Mode:** If `NEXT_PUBLIC_SANITY_PROJECT_ID` or `NEXT_PUBLIC_SANITY_DATASET` is missing/empty, the app MUST run cleanly with realistic local mock data (seeded with the **4 Aravalli states**: `Delhi-NCR`, `Haryana`, `Rajasthan`, `Gujarat`, 12 partner NGOs, 10 redacted HPC appeal snapshots, 7 featured voices, 8 archive voices, 3 demo videos, and 4 sample posters) and display a subtle dismissible dev banner indicating Mock Mode. Never crash on missing env vars.
- **CMS-Driven Regions:** Regions MUST be a Sanity `region` document (`name`, `slug`, `group: 'state' | 'country'`, `order`) referenced by `citizenVideo`. Never hardcode state names in UI filter logic so V2 international countries require zero code changes.
- **Appeal Snapshots (Images Only + Privacy):** `citizenAppeal` accepts **images only** (`PNG`, `JPG`, `WebP`) via Sanity's image CDN—no PDF uploads. Include an explicit admin warning in Sanity field descriptions to crop/blur personal email addresses and phone numbers before publishing.
- **First-Frame Video Previews (No Manual Thumbnail Field):** `citizenVideo` and `demoVideo` schemas MUST NOT include a manual thumbnail upload field. Render previews using HTML5 `<video src={`${url}#t=0.1`} preload="metadata" muted playsInline />` over a dark styled fallback surface.
- **Video Upload Validation:** Restrict Sanity video fields to `accept: 'video/mp4'` and custom validation rejecting files > **8 MB** (`8 * 1024 * 1024` bytes) or non-`.mp4` MIME types.
- **Mux-Ready Abstraction:** Isolate all CMS fetches in `src/lib/cms/` returning a normalized `VideoSource` union (`{ provider: 'sanity'; url: string } | { provider: 'mux'; playbackId: string }`). Render all video playback strictly through `src/components/video/VideoPlayer.tsx` wrapped in a React Error Boundary.
- **Playback Safety:** Never mount multiple active playing `<video>` elements at once. Opening any Featured, Archive, or Demo clip mounts a single `VideoPlayer` inside `VideoLightboxModal`; closing MUST unmount it and stop audio immediately.
- **Studio Safety:** Route `/studio/[[...tool]]` MUST NOT inherit the main site Navbar or Footer. Exclude `visionTool` whenever `process.env.NODE_ENV === 'production'`.

## 4. Coding & Verification Standards
- No `any` types, no suppressed ESLint warnings (`eslint-disable`), no hardcoded personal phone numbers or secrets in code.
- All external links (`wa.me`, Gmail compose URL, NGO URLs, Play Store / App Store links) MUST use `target="_blank" rel="noopener noreferrer"`.
- Add `design-reference/` to `.gitignore` so the prototype JSX never ships to production.
- Never claim a phase is complete without running actual terminal commands and inspecting output. Every bug caught must be fixed and logged in `docs/VERIFICATION_LOG.md`.