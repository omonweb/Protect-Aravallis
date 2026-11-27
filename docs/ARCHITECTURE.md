# Architecture & Technical Design

Technical architecture reference for the **Save Aravalli** platform, covering codebase organization, Sanity CMS data flow, tag-based on-demand revalidation, region extensibility, and the Mux video migration path.

---

## 1. Codebase Directory Map

```
save-aravalli/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── revalidate/
│   │   │       └── route.ts          # POST webhook route executing revalidateTag("campaign-data", "max")
│   │   ├── studio/
│   │   │   └── [[...tool]]/
│   │   │       ├── page.tsx          # Standalone Studio route with Mock Mode guide fallback
│   │   │       └── Studio.tsx        # Client NextStudio component mounting Sanity Studio
│   │   ├── globals.css               # Design tokens, open-zero font features, Tailwind v4 @theme
│   │   ├── layout.tsx                # Root layout mounting Google Barlow Condensed + IBM Plex Sans
│   │   ├── page.tsx                  # Server component fetching campaign data & assembling sections
│   │   ├── robots.ts                 # Dynamic robots.txt generation
│   │   └── sitemap.ts                # Dynamic XML sitemap generator
│   ├── components/
│   │   ├── appeals/
│   │   │   ├── AppealLightboxModal.tsx # Fullscreen modal with 100%/150% zoom & next/prev navigation
│   │   │   └── AppealSnapshotCard.tsx  # Redacted snapshot card with aspect-ratio 3:4 & zoom hover
│   │   ├── layout/
│   │   │   └── Navbar.tsx            # Sticky header with dual CTAs & mobile obsidian drawer
│   │   ├── posters/
│   │   │   ├── PosterPreviewModal.tsx  # High-res preview & PDF/image download launcher
│   │   │   └── ProtestPosterGraphic.tsx# SVG vector poster graphics (Hindi & English slogans)
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx       # Hairline backdrop, elevation cutoff aside & fact strip
│   │   │   ├── CoalitionSection.tsx  # 01 / Coalition partner NGO directory (3 cols / 1 col mobile)
│   │   │   ├── HpcAppealsSection.tsx # 02 / HPC email action box, draft letter drawer & appeal gallery
│   │   │   ├── VoicesGallerySection.tsx # 03 / Region tabs, Embla carousel & video archive grid
│   │   │   ├── ParticipateSection.tsx# 04 / 3-step Field Manual (Posters, GPS Apps, WhatsApp QR)
│   │   │   └── AboutFooter.tsx       # 05 / About text & verified contact desk channels
│   │   ├── ui/
│   │   │   ├── MockModeBanner.tsx    # Responsive dismissible warning when running mock dataset
│   │   │   ├── Toast.tsx             # Hairline copy-feedback toast ("Copied to clipboard")
│   │   │   └── TopographicHairlineMark.tsx # Procedural topographic vector decorative marks
│   │   └── video/
│   │       ├── VideoErrorBoundary.tsx# React Error Boundary isolating media playback crashes
│   │       ├── VideoLightboxModal.tsx# Single-instance 9:16 video modal with play/pause/mute
│   │       ├── VideoPlayer.tsx       # Normalized player abstracting Sanity MP4 vs. Mux HLS
│   │       └── VideoPreviewCard.tsx  # First-frame video card (#t=0.1) with duration & geo badge
│   └── lib/
│       ├── cms/
│       │   ├── __tests__/            # Vitest unit test suites
│       │   │   ├── revalidate.test.ts# Webhook authentication & tag invalidation assertions
│       │   │   └── validators.test.ts# URL encoders, video MIME/size validation, and pagination
│       │   ├── client.ts             # Sanity client initializer, mock fallback switch & data fetcher
│       │   ├── mockData.ts           # Realistic offline seed dataset (4 states, 12 NGOs, 10 appeals)
│       │   ├── queries.ts            # Consolidated GROQ projection queries
│       │   ├── types.ts              # Canonical TypeScript interfaces & VideoSource union
│       │   └── validators.ts         # Pure functions for email URLs, wa.me links, and video limits
│       └── sanity/
│           ├── schemaTypes/          # Sanity document and object schema definitions
│           │   ├── citizenAppeal.ts  # Image-only citizen appeal snapshots with privacy guidance
│           │   ├── citizenVideo.ts   # 8 MB / video/mp4 validated citizen video dispatches
│           │   ├── demoVideo.ts      # Tutorial videos demonstrating geotag camera recording
│           │   ├── partnerNgo.ts     # Coalition partner organisation entries
│           │   ├── region.ts         # Extensible regions (states or international countries)
│           │   ├── samplePoster.ts   # Downloadable campaign posters
│           │   └── siteSettings.ts   # Global campaign headers, HPC email addresses, and draft letter
│           ├── env.ts                # Client environment variable sanitizers
│           └── schema.ts             # Schema registry for Sanity Studio
├── public/mock/                      # Pre-generated valid MP4, appeal SVGs, and poster PDFs
├── design-reference/                 # Approved JSX design prototype (git-ignored for production)
├── docs/                             # Operational, architecture, and deployment documentation
├── next.config.ts                    # Next.js 16 configuration with Turbopack & remotePatterns
└── vitest.config.ts                  # Vitest configuration mapping @/* path alias to ./src/*
```

---

## 2. Sanity-to-Next.js Data Flow

```mermaid
flowchart TD
    A[Incoming Request] --> B{Are Sanity Env Vars Configured?}
    B -- No --> C[Load Local Offline Mock Dataset]
    C --> D[Return MockPageData + isMockMode: true]
    B -- Yes --> E[Execute Consolidated GROQ Query]
    E --> F[Sanity Edge CDN api.sanity.io]
    F --> G[Normalize Data & Transform Image/Video URLs]
    G --> H[Return Live CampaignPageData + isMockMode: false]
    D --> I[Server Component Page src/app/page.tsx]
    H --> I
    I --> J[Next.js Cache Tag: 'campaign-data']
    J --> K[Render Static HTML with Suspense & Hydrate Components]
```

1. **Environment Detection:** [src/lib/cms/client.ts](file:///c:/Users/arora/Desktop/save-aravalli/src/lib/cms/client.ts) tests `isSanityConfigured()`. If project ID or dataset is absent, the application instantly returns `MOCK_CAMPAIGN_DATA` with `isMockMode: true`.
2. **GROQ Projection:** In live mode, [src/lib/cms/queries.ts](file:///c:/Users/arora/Desktop/save-aravalli/src/lib/cms/queries.ts) queries `siteSettings`, `partnerNgo[]`, `citizenAppeal[]`, `citizenVideo[]`, `demoVideo[]`, `samplePoster[]`, and `region[]` in a single optimized payload.
3. **URL Normalization:** Sanity file assets (videos) resolve via `asset->url`, and image assets resolve via `@sanity/image-url` builder.
4. **Caching Strategy:** The fetch is wrapped with `next: { tags: ["campaign-data"] }` to ensure zero database hits during high viral traffic until an editor publishes changes in Sanity Studio.

---

## 3. On-Demand Revalidation Webhook Flow (`/api/revalidate`)

```mermaid
sequenceDiagram
    autonumber
    participant Sanity as Sanity CMS Studio
    participant Webhook as Next.js API /api/revalidate
    participant Cache as Next.js 16 Tag Cache
    participant Visitor as Public Website Visitors

    Sanity->>Webhook: POST /api/revalidate?secret=TOKEN (or x-revalidate-secret)
    Note over Webhook: Check SANITY_REVALIDATE_SECRET
    alt Secret Missing or Invalid
        Webhook-->>Sanity: 401 Unauthorized (Tag not invalidated)
    else Secret Valid
        Webhook->>Cache: revalidateTag("campaign-data", "max")
        Cache-->>Webhook: Tag invalidated
        Webhook-->>Sanity: 200 OK { revalidated: true, tag: "campaign-data" }
        Visitor->>Cache: Next incoming request
        Cache->>Visitor: Background re-render & fresh static page served
    end
```

### Next.js 16 Signature Compliance
Next.js 16 requires a 2-argument signature for `revalidateTag(tag, profile)`. The webhook in [src/app/api/revalidate/route.ts](file:///c:/Users/arora/Desktop/save-aravalli/src/app/api/revalidate/route.ts) passes `"max"` as the cache life profile:
```ts
revalidateTag("campaign-data", "max");
```

---

## 4. CMS-Driven Region Extensibility Model

The platform avoids hardcoding state names in UI filter logic. Regions are modeled as distinct documents in Sanity:

```ts
// schema: region
{
  name: "region",
  title: "Regions & Range States",
  type: "document",
  fields: [
    { name: "name", title: "Region Name", type: "string" },       // e.g. "Haryana", "United Kingdom"
    { name: "slug", title: "Slug", type: "slug" },                // e.g. "haryana", "uk"
    {
      name: "group",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Range State (India)", value: "state" },
          { title: "International Chapter", value: "country" },
        ],
      },
    },
    { name: "order", title: "Display Order", type: "number" },
  ],
}
```

### How to Add V2 International Countries:
1. Log into `/studio` and open **Regions & Range States**.
2. Create a new document:
   - **Name:** "United Kingdom" (or "Global Diaspora", "Canada", etc.)
   - **Slug:** `united-kingdom`
   - **Category:** Select "International Chapter"
   - **Order:** e.g., `5`
3. When uploading a citizen video dispatch, assign this new region in the video's **Region Reference** dropdown.
4. **Zero Code Changes Required:** The frontend region tab bar automatically fetches all active regions from the CMS, generates a filter tab for the new country, and filters videos dynamically.

---

## 5. Mux Video Migration Checklist

The platform uses a `VideoSource` union abstraction in [src/lib/cms/types.ts](file:///c:/Users/arora/Desktop/save-aravalli/src/lib/cms/types.ts) and [src/components/video/VideoPlayer.tsx](file:///c:/Users/arora/Desktop/save-aravalli/src/components/video/VideoPlayer.tsx) so migrating from Sanity MP4 direct hosting to Mux HLS requires zero structural redesign.

When moving to Mux:

- [ ] **Step 1: Install Mux Sanity Plugin in Studio**
  ```bash
  npm install sanity-plugin-mux-input
  ```
- [ ] **Step 2: Add Mux Plugin to Sanity Config**
  In `src/lib/sanity/schema.ts` (or `sanity.config.ts`), add `muxInput()` from `sanity-plugin-mux-input`.
- [ ] **Step 3: Update `citizenVideo` Schema Field**
  In `src/lib/sanity/schemaTypes/citizenVideo.ts`, replace (or supplement) the file field with `mux.video`:
  ```ts
  {
    name: 'muxVideo',
    title: 'Mux Video',
    type: 'mux.video',
  }
  ```
- [ ] **Step 4: Update GROQ Projection Query**
  In `src/lib/cms/queries.ts`, project the Mux asset playback ID:
  ```groq
  "muxPlaybackId": muxVideo.asset->playbackId
  ```
- [ ] **Step 5: Switch `VideoSource` in CMS Client Normalization**
  In `src/lib/cms/client.ts`, map incoming items:
  ```ts
  videoSource: item.muxPlaybackId
    ? { provider: 'mux', playbackId: item.muxPlaybackId }
    : { provider: 'sanity', url: item.videoUrl }
  ```
- [ ] **Step 6: HLS Playback Verification**
  `VideoPlayer.tsx` is already implemented to play `https://stream.mux.com/${source.playbackId}.m3u8` with full error boundary and unmount isolation. Test video streaming across Chrome, Safari iOS, and Android.
