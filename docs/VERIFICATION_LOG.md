# Verification & Bug Resolution Log — Phases 1 to 5

### 1. Phase 1 Verification
- **Issue:** ESLint scanned `design-reference/approved-mockup.jsx` which triggered warnings/errors for `<img>` and prototype hooks.
- **Resolution:** Added `"design-reference/**"` to `globalIgnores` in [eslint.config.mjs](file:///c:/Users/arora/Desktop/save-aravalli/eslint.config.mjs) per project rule requiring `design-reference` exclusion. Both `tsc --noEmit` and `npm run lint` passed with 0 errors.

### 2. Phase 2 Verification
- **Issue:** In Next.js 16.4.6 (`next@16.4.6`), `revalidateTag(tag)` requires a second profile argument (`profile: string | CacheLifeConfig`). Calling `revalidateTag("campaign-data")` caused TS2554 ("Expected 2 arguments, but got 1").
- **Resolution:** Updated [src/app/api/revalidate/route.ts](file:///c:/Users/arora/Desktop/save-aravalli/src/app/api/revalidate/route.ts) to pass `"max"` as the second profile argument (`revalidateTag("campaign-data", "max")`).
- **Mock Assets Generation:** Generated minimal valid MP4 (`sample-clip.mp4`), 10 appeal SVGs, 4 poster SVGs, and 4 minimal valid PDFs in `public/mock/`.

### 3. Phase 3 Verification
- **Issue 1:** ESLint reported `react-hooks/set-state-in-effect` in `AppealLightboxModal` and `VideoLightboxModal` when calling `setState` inside `useEffect` on active item change.
- **Resolution 1:** Replaced imperative reset effects with pure state derivation in `AppealLightboxModal` and used React keys on modal mounts in `VoicesGallerySection` and `ParticipateSection` for fresh initial state.
- **Issue 2:** ESLint reported `@typescript-eslint/no-explicit-any` in `AboutFooter.tsx`.
- **Resolution 2:** Explicitly typed and conditionally rendered `<a>` vs `<button>` elements without `any`.
- **Issue 3:** Next.js 16 with `cacheComponents: true` and `partialPrefetching: true` failed prerendering for `/studio/[[...tool]]` when using `export const dynamic = "force-dynamic"`.
- **Resolution 3:** Removed `export const dynamic = "force-dynamic"` per Next.js 16 breaking change rules and added an intentional dynamic runtime Suspense connection marker (`await connection()`) alongside static metadata export in [src/app/studio/[[...tool]]/page.tsx](file:///c:/Users/arora/Desktop/save-aravalli/src/app/studio/[[...tool]]/page.tsx).

---

### 4. Phase 4 Verification (Unit Tests — Vitest)
- **Configuration:** Created [vitest.config.ts](file:///c:/Users/arora/Desktop/save-aravalli/vitest.config.ts) mapping path alias `@/*` to `./src/*`, and added `"test": "vitest run"` to [package.json](file:///c:/Users/arora/Desktop/save-aravalli/package.json).
- **Unit Test Suites Authored:**
  1. [src/lib/cms/__tests__/validators.test.ts](file:///c:/Users/arora/Desktop/save-aravalli/src/lib/cms/__tests__/validators.test.ts) (16 tests):
     - `buildAppealUrls`: Verified `gmailUrl` (`https://mail.google.com/mail/?view=cm&fs=1...`) and `mailtoUrl` encode `to`, `cc`, `subject`, and multiline `body` with newlines and special characters.
     - `buildWhatsAppUrl`: Verified non-digit stripping and URL encoding for `https://wa.me/...`.
     - `validateVideoAsset`: Verified valid `video/mp4` <= 8 MB, rejection of `.mov`/non-mp4 MIME types, and rejection of `.mp4` > 8 MB.
     - `filterAndPaginateVideos` & `paginateItems`: Verified `All`, regional filtering across 4 Aravalli states (`delhi-ncr`, `haryana`, `rajasthan`, `gujarat`), empty matches, and progressive slices (`hasMore` logic).
  2. [src/lib/cms/__tests__/revalidate.test.ts](file:///c:/Users/arora/Desktop/save-aravalli/src/lib/cms/__tests__/revalidate.test.ts) (6 tests):
     - Verified `POST /api/revalidate` returns `401` on missing or invalid `SANITY_REVALIDATE_SECRET`.
     - Verified `POST /api/revalidate` returns `200` on valid secret via query param or `x-revalidate-secret` header.
     - Asserted `revalidateTag` is called with `"campaign-data"` and `"max"` matching Next.js 16's 2-argument signature.
     - Verified `GET` delegation to `POST`.
- **Phase 4 Gate Results:**
  - `npm run test`: **22 passed** across 2 test files (Exit code 0)
  - `npx tsc --noEmit`: 0 errors (Exit code 0)
  - `npm run lint`: 0 errors, 0 warnings (Exit code 0)
  - `npm run build`: 0 errors, optimized production build generated (Exit code 0)

---

### 5. Phase 5 Verification (Live Local Server & Browser Verification)
- **Environment:** Production server (`next start`) running at `http://localhost:3000`.
- **Viewports Tested:** Desktop (`1440x900`) and Mobile (`390x844`), plus `/studio`.
- **Empirical Observations:**
  1. **Console & Hydration:** Zero console errors, zero uncaught runtime errors, zero React hydration mismatches.
  2. **Asset Requests:** All mock assets (`/mock/sample-clip.mp4`, 10 appeal SVGs, 4 poster SVGs & PDFs) loaded with HTTP 200 OK.
  3. **Typography Check:** `Barlow Condensed` on headers/numbers and `IBM Plex Sans` on body/labels; tabular numbers (`tabular-nums`) render open zeros on `00:10`, `01`–`05`, `30`, `100m` with zero `IBM Plex Mono` presence.
  4. **Dual CTAs & Layout:**
     - Navbar: "Send Appeal" (`#1C4532`) + "Send 10s Clip" (`#C2411D`) co-equal CTAs.
     - Smooth scrolling anchor navigation across `#coalition`, `#appeals`, `#voices`, `#participate`, `#about`.
     - Hero: Dual CTAs + secondary "Watch Citizen Voices" + 3-column hairline Fact Strip.
     - Coalition: 12 partner organisations directory (3 cols desktop, 1 col mobile).
  5. **Interactive Section Verification:**
     - `#appeals`: Both HPC To (`hpc-aravalli@nic.in`) and Save Aravalli CC (`appeals@savearavalli.org`) emails upfront with `KEEP IN CC` badge; copy email buttons functional; Gmail compose and Default Email links verified; preview draft letter drawer expands/collapses cleanly; appeal carousel navigates; "View All Citizen Appeals" grid expands to all 10 items; `AppealLightboxModal` opens with working 150%/100% zoom toggle, next/prev arrows, and Escape key dismissal.
     - `#voices`: Region filter tabs filter 4 states; "Load More Voices" reveals all archive clips; featured dispatches carousel scrolls; `VideoLightboxModal` plays `/mock/sample-clip.mp4` with play/pause and mute/unmute; closing immediately unmounts `<video>` with zero audio leak.
     - `#participate`: Step 01 poster modal opens with working PDF and SVG download links; Step 02 camera app cards, GPS lock 3s tip, and 3 demo videos tested; Step 03 WhatsApp copy button works, `wa.me` CTA valid, desktop QR code renders and is hidden on mobile.
     - `/studio`: Obsidian Mock Mode guide rendered cleanly without crash; main site Navbar and Footer completely excluded.

- **Bugs Caught & Resolved in Phase 5:**
  - **Bug 1 (Mobile Horizontal Overflow on Mock Mode Banner):**
    - *Detection:* On 390px mobile viewport, the temporary `MockModeBanner` contained non-wrapping text that extended to `x=507px`, introducing a horizontal scrollbar prior to dismissal.
    - *Resolution:* Added `flex-wrap`, `break-words`, and responsive padding to [src/components/ui/MockModeBanner.tsx](file:///c:/Users/arora/Desktop/save-aravalli/src/components/ui/MockModeBanner.tsx).
    - *Verification:* Re-verified on `390x844` mobile viewport with banner visible: bounding box measured strictly 375.2px <= 390px with zero horizontal scrollbar.
  - **Bug 2 (Hero Background Image Optimization 400 Bad Request):**
    - *Detection:* Next.js image optimization endpoint `/_next/image` returned `HTTP 400 Bad Request` for the Unsplash mountain ridge background because `images.unsplash.com` was not declared in `images.remotePatterns`.
    - *Resolution:* Added `images.unsplash.com` to `remotePatterns` in [next.config.ts](file:///c:/Users/arora/Desktop/save-aravalli/next.config.ts).
    - *Verification:* Re-verified on `1440x900` desktop viewport: image optimization endpoint returned `HTTP 200 OK` and hero background rendered in full resolution.

---

### 6. Final Gate Summary (All Phases Complete)
All 4 gate commands executed and verified with 100% pass rate:
- `npm run test`: **22 passed** (Exit code 0)
- `npx tsc --noEmit`: **0 errors** (Exit code 0)
- `npm run lint`: **0 errors, 0 warnings** (Exit code 0)
- `npm run build`: **0 errors**, all 6 routes compiled and optimized cleanly (Exit code 0)
- Local production server stopped cleanly.
