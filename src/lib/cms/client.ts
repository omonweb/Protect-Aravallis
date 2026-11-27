import { createClient } from "next-sanity";
import {
  citizenAppealsQuery,
  citizenVideosQuery,
  demoVideosQuery,
  partnerNgosQuery,
  regionsQuery,
  samplePostersQuery,
  siteSettingsQuery,
} from "./queries";
import {
  CampaignPageData,
  CitizenAppealItem,
  CitizenVideoItem,
  DemoVideoItem,
  PartnerNgo,
  RegionItem,
  SamplePosterItem,
  SiteSettings,
} from "./types";
import {
  MOCK_CAMPAIGN_PAGE_DATA,
  MOCK_CITIZEN_APPEALS,
  MOCK_CITIZEN_VIDEOS,
  MOCK_DEMO_VIDEOS,
  MOCK_PARTNER_NGOS,
  MOCK_REGIONS,
  MOCK_SAMPLE_POSTERS,
  MOCK_SITE_SETTINGS,
} from "./mockData";

export const isSanityConfigured = Boolean(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID &&
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID.trim().length > 0
);

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
      dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
      apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01",
      useCdn: process.env.NODE_ENV === "production",
    })
  : null;

export async function getCampaignPageData(): Promise<CampaignPageData> {
  if (!sanityClient) {
    return MOCK_CAMPAIGN_PAGE_DATA;
  }

  try {
    const fetchOptions = {
      next: { revalidate: 300, tags: ["campaign-data"] },
    };

    const [
      rawSettings,
      rawNgos,
      rawRegions,
      rawAppeals,
      rawVideos,
      rawDemos,
      rawPosters,
    ] = await Promise.all([
      sanityClient.fetch<Partial<SiteSettings> | null>(
        siteSettingsQuery,
        {},
        fetchOptions
      ),
      sanityClient.fetch<PartnerNgo[]>(partnerNgosQuery, {}, fetchOptions),
      sanityClient.fetch<RegionItem[]>(regionsQuery, {}, fetchOptions),
      sanityClient.fetch<
        Array<{
          id: string;
          refCode?: string;
          senderName: string;
          city: string;
          dateLabel?: string;
          subject?: string;
          excerpt?: string;
          isFeatured?: boolean;
          publishedAt?: string;
          snapshotImageUrl: string;
        }>
      >(citizenAppealsQuery, {}, fetchOptions),
      sanityClient.fetch<
        Array<{
          id: string;
          contributorName: string;
          city: string;
          regionSlug: string;
          regionName: string;
          coordinates?: string;
          recordedAt?: string;
          quote?: string;
          duration?: number;
          isFeatured?: boolean;
          publishedAt?: string;
          videoUrl?: string;
        }>
      >(citizenVideosQuery, {}, fetchOptions),
      sanityClient.fetch<
        Array<{
          id: string;
          demoLabel: string;
          title: string;
          framingTip: string;
          posterTag?: string;
          order?: number;
          duration?: number;
          videoUrl?: string;
        }>
      >(demoVideosQuery, {}, fetchOptions),
      sanityClient.fetch<
        Array<{
          id: string;
          title: string;
          refCode: string;
          previewImageUrl?: string;
          pdfUrl?: string;
          order?: number;
        }>
      >(samplePostersQuery, {}, fetchOptions),
    ]);

    // Site Settings with fallback
    const siteSettings: SiteSettings = {
      ...MOCK_SITE_SETTINGS,
      ...(rawSettings || {}),
      heroHeadlineHi:
        rawSettings?.heroHeadlineHi?.trim() || MOCK_SITE_SETTINGS.heroHeadlineHi,
      heroSubheadlineHi:
        rawSettings?.heroSubheadlineHi?.trim() || MOCK_SITE_SETTINGS.heroSubheadlineHi,
      aboutTextHi:
        rawSettings?.aboutTextHi?.trim() || MOCK_SITE_SETTINGS.aboutTextHi,
      heroBackgroundImageUrl:
        rawSettings?.heroBackgroundImageUrl ||
        rawSettings?.heroImageUrl ||
        MOCK_SITE_SETTINGS.heroBackgroundImageUrl,
      hpcAppealDraftBody:
        rawSettings && (rawSettings.hpcAppealDraftBody == null || rawSettings.hpcAppealDraftBody === "null")
          ? ""
          : (rawSettings?.hpcAppealDraftBody ?? MOCK_SITE_SETTINGS.hpcAppealDraftBody),
      facts:
        rawSettings?.facts && rawSettings.facts.length === 3
          ? rawSettings.facts
          : MOCK_SITE_SETTINGS.facts,
      androidPrimaryApp: {
        ...MOCK_SITE_SETTINGS.androidPrimaryApp,
        ...(rawSettings?.androidPrimaryApp || {}),
      },
      androidBackupApp: {
        ...MOCK_SITE_SETTINGS.androidBackupApp,
        ...(rawSettings?.androidBackupApp || {}),
      },
      iosPrimaryApp: {
        ...MOCK_SITE_SETTINGS.iosPrimaryApp,
        ...(rawSettings?.iosPrimaryApp || {}),
      },
      iosBackupApp: {
        ...MOCK_SITE_SETTINGS.iosBackupApp,
        ...(rawSettings?.iosBackupApp || {}),
      },
    };

    const partnerNgos: PartnerNgo[] =
      rawNgos && rawNgos.length > 0 ? rawNgos : MOCK_PARTNER_NGOS;

    const regions: RegionItem[] =
      rawRegions && rawRegions.length > 0 ? rawRegions : MOCK_REGIONS;

    // Transform Appeals
    const allAppeals: CitizenAppealItem[] =
      rawAppeals && rawAppeals.length > 0
        ? rawAppeals.map((item, idx) => ({
            id: item.id || `appeal-${idx}`,
            refCode: item.refCode || `APP-2026-${String(100 + idx).padStart(4, "0")}`,
            senderName: item.senderName,
            role: "Citizen Contributor",
            city: item.city,
            dateLabel:
              item.dateLabel ||
              (item.publishedAt
                ? new Date(item.publishedAt)
                    .toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })
                    .toUpperCase()
                : "NOV 2026"),
            shortDate:
              item.dateLabel?.split(" · ")[0] ||
              (item.publishedAt
                ? new Date(item.publishedAt)
                    .toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })
                    .toUpperCase()
                : "NOV 2026"),
            subject:
              item.subject ||
              "Citizen Representation: Reject the 100-Metre Cutoff & Protect the Entire Aravalli Range",
            excerpt: item.excerpt || "",
            snippet: item.excerpt || "",
            paragraphs: [
              "Respected Chairperson and Members of the High-Powered Committee,",
              item.excerpt ||
                "I am submitting this appeal to formally oppose defining the Aravalli Range using an arbitrary 100-metre local-relief cutoff.",
              "I respectfully urge the Committee to recommend complete geological and ecological protection of the entire range in its November 30, 2026 report.",
            ],
            snapshotImageUrl: item.snapshotImageUrl,
            isFeatured: Boolean(item.isFeatured),
            publishedAt: item.publishedAt,
          }))
        : MOCK_CITIZEN_APPEALS;

    const featuredAppeals = allAppeals.filter((a) => a.isFeatured);

    // Transform Videos - Preserve newest-first order from GROQ
    const citizenVideos: CitizenVideoItem[] =
      rawVideos && rawVideos.length > 0
        ? rawVideos.map((item, idx) => ({
            id: item.id || `video-${idx}`,
            contributorName: item.contributorName,
            city: item.city,
            regionSlug: item.regionSlug || "delhi-ncr",
            regionName: item.regionName || "Delhi-NCR",
            coordinates: item.coordinates || "28.4595° N, 77.0266° E",
            recordedAt: item.recordedAt || "NOV 2026",
            quote: item.quote?.trim() || "",
            duration:
              typeof item.duration === "number" && item.duration > 0
                ? item.duration
                : 10,
            videoSource: { provider: "sanity", url: item.videoUrl || "" },
            fallbackTone: ["#2B3328", "#151814"] as [string, string],
            isFeatured: Boolean(item.isFeatured),
            publishedAt: item.publishedAt,
          }))
        : MOCK_CITIZEN_VIDEOS;

    const featuredVideos = citizenVideos.filter((v) => v.isFeatured);
    const archiveVideos = citizenVideos.filter((v) => !v.isFeatured);

    // Transform Demo Videos
    const demoVideos: DemoVideoItem[] =
      rawDemos && rawDemos.length > 0
        ? rawDemos.map((item) => ({
            id: item.id,
            demoIndex: item.demoLabel,
            title: item.title,
            framingTip: item.framingTip,
            posterTag: item.posterTag || "SAVE ARAVALLI",
            duration:
              typeof item.duration === "number" && item.duration > 0
                ? item.duration
                : 10,
            videoSource: { provider: "sanity", url: item.videoUrl || "" },
            fallbackTone: ["#232E27", "#111613"] as [string, string],
            order: item.order,
          }))
        : MOCK_DEMO_VIDEOS;

    // Transform Posters
    const samplePosters: SamplePosterItem[] =
      rawPosters && rawPosters.length > 0
        ? rawPosters.map((item, idx) => ({
            id: item.id || `poster-${idx + 1}`,
            refCode: item.refCode,
            title: item.title,
            line1: item.title.split("/")[0]?.trim() || item.title,
            line2: item.title.split("/")[1]?.trim() || "STAND WITH ARAVALLI",
            kicker: "PROTECT EVERY RIDGE & FOOTHILL",
            footer: "SAVEARAVALLI.ORG",
            bg: idx % 2 === 0 ? "#121311" : "#F4F1EA",
            fg: idx % 2 === 0 ? "#F4F1EA" : "#121311",
            accent: "#C2411D",
            rule: idx % 2 === 0 ? "#2E302C" : "#121311",
            previewImageUrl: item.previewImageUrl || "",
            pdfUrl: item.pdfUrl || item.previewImageUrl || "",
            order: item.order,
          }))
        : MOCK_SAMPLE_POSTERS;

    return {
      isMockMode: false,
      siteSettings,
      partnerNgos,
      regions,
      featuredAppeals:
        featuredAppeals.length > 0 ? featuredAppeals : allAppeals.slice(0, 6),
      allAppeals,
      citizenVideos,
      featuredVideos:
        featuredVideos.length > 0 ? featuredVideos : citizenVideos.slice(0, 7),
      archiveVideos,
      demoVideos,
      samplePosters,
    };
  } catch (err) {
    console.warn("Failed to fetch from Sanity CMS, falling back to Mock Mode:", err);
    return MOCK_CAMPAIGN_PAGE_DATA;
  }
}
