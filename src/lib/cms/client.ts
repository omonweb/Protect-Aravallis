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
  MOCK_SITE_SETTINGS,
} from "./mockData";

export const isSanityConfigured = Boolean(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID &&
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID.trim().length > 0
);

export function isMockModeEnabled(): boolean {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const hasProjectId = Boolean(projectId && projectId.trim().length > 0);
  return process.env.NEXT_PUBLIC_SANITY_MOCK_MODE === "true" || !hasProjectId;
}

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
      dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
      apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01",
      useCdn: false,
    })
  : null;

function pickString(value: string | null | undefined, fallback: string): string;
function pickString(value: string | null | undefined, fallback?: string): string | undefined;
function pickString(value: string | null | undefined, fallback?: string): string | undefined {
  if (typeof value === "string" && value.trim().length > 0) {
    return value;
  }
  return fallback;
}

function mergeSiteSettings(rawSettings: Partial<SiteSettings> | null | undefined): SiteSettings {
  const merged: SiteSettings = { ...MOCK_SITE_SETTINGS };

  if (rawSettings) {
    for (const key of Object.keys(MOCK_SITE_SETTINGS) as Array<keyof SiteSettings>) {
      const fallback = MOCK_SITE_SETTINGS[key];
      const incoming = rawSettings[key];
      if (typeof fallback === "string" && typeof incoming === "string" && incoming.trim().length > 0) {
        (merged as unknown as Record<string, unknown>)[key] = incoming;
      }
    }
  }

  return {
    ...merged,
    heroHeadlineHi: pickString(rawSettings?.heroHeadlineHi, MOCK_SITE_SETTINGS.heroHeadlineHi),
    heroSubheadlineHi: pickString(rawSettings?.heroSubheadlineHi, MOCK_SITE_SETTINGS.heroSubheadlineHi),
    aboutTextHi: pickString(rawSettings?.aboutTextHi, MOCK_SITE_SETTINGS.aboutTextHi),
    heroImageUrl: pickString(rawSettings?.heroImageUrl, MOCK_SITE_SETTINGS.heroImageUrl),
    heroBackgroundImageUrl:
      pickString(rawSettings?.heroBackgroundImageUrl) ||
      pickString(rawSettings?.heroImageUrl) ||
      MOCK_SITE_SETTINGS.heroBackgroundImageUrl,
    reportDeadlineNote: pickString(rawSettings?.reportDeadlineNote, MOCK_SITE_SETTINGS.reportDeadlineNote),
    navbarAppealCtaLabel: pickString(rawSettings?.navbarAppealCtaLabel, MOCK_SITE_SETTINGS.navbarAppealCtaLabel),
    navbarClipCtaLabel: pickString(rawSettings?.navbarClipCtaLabel, MOCK_SITE_SETTINGS.navbarClipCtaLabel),
    heroAppealCtaLabel: pickString(rawSettings?.heroAppealCtaLabel, MOCK_SITE_SETTINGS.heroAppealCtaLabel),
    heroClipCtaLabel: pickString(rawSettings?.heroClipCtaLabel, MOCK_SITE_SETTINGS.heroClipCtaLabel),
    heroVoicesCtaLabel: pickString(rawSettings?.heroVoicesCtaLabel, MOCK_SITE_SETTINGS.heroVoicesCtaLabel),
    coalitionEyebrow: pickString(rawSettings?.coalitionEyebrow, MOCK_SITE_SETTINGS.coalitionEyebrow),
    coalitionHeading: pickString(rawSettings?.coalitionHeading, MOCK_SITE_SETTINGS.coalitionHeading),
    appealsEyebrow: pickString(rawSettings?.appealsEyebrow, MOCK_SITE_SETTINGS.appealsEyebrow),
    appealsHeading: pickString(rawSettings?.appealsHeading, MOCK_SITE_SETTINGS.appealsHeading),
    appealsSubheading: pickString(rawSettings?.appealsSubheading, MOCK_SITE_SETTINGS.appealsSubheading),
    appealsSnapshotsHeading: pickString(rawSettings?.appealsSnapshotsHeading, MOCK_SITE_SETTINGS.appealsSnapshotsHeading),
    appealsSnapshotsSubheading: pickString(
      rawSettings?.appealsSnapshotsSubheading,
      MOCK_SITE_SETTINGS.appealsSnapshotsSubheading
    ),
    voicesEyebrow: pickString(rawSettings?.voicesEyebrow, MOCK_SITE_SETTINGS.voicesEyebrow),
    voicesHeading: pickString(rawSettings?.voicesHeading, MOCK_SITE_SETTINGS.voicesHeading),
    voicesSubheading: pickString(rawSettings?.voicesSubheading, MOCK_SITE_SETTINGS.voicesSubheading),
    participateEyebrow: pickString(rawSettings?.participateEyebrow, MOCK_SITE_SETTINGS.participateEyebrow),
    participateHeading: pickString(rawSettings?.participateHeading, MOCK_SITE_SETTINGS.participateHeading),
    participateSubheading: pickString(rawSettings?.participateSubheading, MOCK_SITE_SETTINGS.participateSubheading),
    gpsLockNotice: pickString(rawSettings?.gpsLockNotice, MOCK_SITE_SETTINGS.gpsLockNotice),
    whatsappNumber:
      pickString(rawSettings?.whatsappNumber) ||
      pickString(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) ||
      MOCK_SITE_SETTINGS.whatsappNumber,
    footerEyebrow: pickString(rawSettings?.footerEyebrow, MOCK_SITE_SETTINGS.footerEyebrow),
    hpcAppealDraftBody:
      rawSettings && (rawSettings.hpcAppealDraftBody == null || rawSettings.hpcAppealDraftBody === "null")
        ? ""
        : (rawSettings?.hpcAppealDraftBody ?? MOCK_SITE_SETTINGS.hpcAppealDraftBody),
    facts:
      rawSettings?.facts && rawSettings.facts.length === 3
        ? rawSettings.facts
        : MOCK_SITE_SETTINGS.facts,
    androidPrimaryApp: {
      name: pickString(rawSettings?.androidPrimaryApp?.name, MOCK_SITE_SETTINGS.androidPrimaryApp.name),
      url: pickString(rawSettings?.androidPrimaryApp?.url, MOCK_SITE_SETTINGS.androidPrimaryApp.url),
    },
    androidBackupApp: {
      name: pickString(rawSettings?.androidBackupApp?.name, MOCK_SITE_SETTINGS.androidBackupApp.name),
      url: pickString(rawSettings?.androidBackupApp?.url, MOCK_SITE_SETTINGS.androidBackupApp.url),
    },
    iosPrimaryApp: {
      name: pickString(rawSettings?.iosPrimaryApp?.name, MOCK_SITE_SETTINGS.iosPrimaryApp.name),
      url: pickString(rawSettings?.iosPrimaryApp?.url, MOCK_SITE_SETTINGS.iosPrimaryApp.url),
    },
    iosBackupApp: {
      name: pickString(rawSettings?.iosBackupApp?.name, MOCK_SITE_SETTINGS.iosBackupApp.name),
      url: pickString(rawSettings?.iosBackupApp?.url, MOCK_SITE_SETTINGS.iosBackupApp.url),
    },
  };
}

function createEmptyLiveData(siteSettings: SiteSettings = MOCK_SITE_SETTINGS): CampaignPageData {
  return {
    isMockMode: false,
    siteSettings,
    partnerNgos: [],
    regions: [],
    featuredAppeals: [],
    allAppeals: [],
    citizenVideos: [],
    featuredVideos: [],
    archiveVideos: [],
    demoVideos: [],
    samplePosters: [],
  };
}

export async function getCampaignPageData(): Promise<CampaignPageData> {
  if (isMockModeEnabled() || !sanityClient) {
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

    // Site Settings with scalar field-level defaults
    const siteSettings = mergeSiteSettings(rawSettings);

    const partnerNgos: PartnerNgo[] = Array.isArray(rawNgos) ? rawNgos : [];

    const regions: RegionItem[] = Array.isArray(rawRegions) ? rawRegions : [];

    // Transform Appeals (never fall back to mock collections)
    const allAppeals: CitizenAppealItem[] = Array.isArray(rawAppeals)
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
      : [];

    const featuredAppeals = allAppeals.filter((a) => a.isFeatured);

    // Transform Videos - Preserve newest-first order from GROQ
    const citizenVideos: CitizenVideoItem[] = Array.isArray(rawVideos)
      ? rawVideos.map((item, idx) => ({
          id: item.id || `video-${idx}`,
          contributorName: item.contributorName,
          city: item.city,
          regionSlug: item.regionSlug || "",
          regionName: item.regionName || "",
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
      : [];

    const featuredVideos = citizenVideos.filter((v) => v.isFeatured);
    const archiveVideos = citizenVideos.filter((v) => !v.isFeatured);

    // Transform Demo Videos
    const demoVideos: DemoVideoItem[] = Array.isArray(rawDemos)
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
      : [];

    // Transform Posters
    const samplePosters: SamplePosterItem[] = Array.isArray(rawPosters)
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
      : [];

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
    console.warn("Failed to fetch from Sanity CMS:", err);
    return createEmptyLiveData();
  }
}
