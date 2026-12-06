import { cacheLife, cacheTag } from "next/cache";
import { createClient } from "next-sanity";
import {
  citizenVideosQuery,
  demoVideosQuery,
  officialLettersQuery,
  partnerNgosQuery,
  regionsQuery,
  samplePostersQuery,
  siteSettingsQuery,
  supporterDirectoryQuery,
} from "./queries";
import {
  CampaignPageData,
  CitizenVideoItem,
  DemoVideoItem,
  OfficialLetterItem,
  PartnerNgo,
  PdfDocumentItem,
  RegionItem,
  SamplePosterItem,
  SiteSettings,
  SupporterDirectoryData,
  SupporterRow,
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
    iosPrimaryApp: {
      name: pickString(rawSettings?.iosPrimaryApp?.name, MOCK_SITE_SETTINGS.iosPrimaryApp.name),
      url: pickString(rawSettings?.iosPrimaryApp?.url, MOCK_SITE_SETTINGS.iosPrimaryApp.url),
    },
    instagramHandle: rawSettings
      ? (pickString(rawSettings.instagramHandle, "") ?? "")
      : MOCK_SITE_SETTINGS.instagramHandle,
    instagramUrl: rawSettings
      ? (pickString(rawSettings.instagramUrl, "") ?? "")
      : MOCK_SITE_SETTINGS.instagramUrl,
    xHandle: rawSettings
      ? (pickString(rawSettings.xHandle, "") ?? "")
      : MOCK_SITE_SETTINGS.xHandle,
    xUrl: rawSettings
      ? (pickString(rawSettings.xUrl, "") ?? "")
      : MOCK_SITE_SETTINGS.xUrl,
  };
}

const DEFAULT_SUPPORTER_DIRECTORY_TITLE = "Citizens Supporting the Aravallis";

function createEmptySupporterDirectory(
  title?: string,
  lastUpdatedNote?: string
): SupporterDirectoryData {
  return {
    title: title?.trim() || DEFAULT_SUPPORTER_DIRECTORY_TITLE,
    lastUpdatedNote: lastUpdatedNote?.trim() || undefined,
    supporters: [],
    totalCount: 0,
  };
}

function createEmptyLiveData(siteSettings: SiteSettings = MOCK_SITE_SETTINGS): CampaignPageData {
  return {
    isMockMode: false,
    siteSettings,
    partnerNgos: [],
    regions: [],
    officialLetters: [],
    supporterDirectory: createEmptySupporterDirectory(),
    citizenVideos: [],
    featuredVideos: [],
    archiveVideos: [],
    demoVideos: [],
    samplePosters: [],
  };
}

interface RawPdfDocument {
  id?: string;
  title?: string;
  coverImageUrl?: string;
  pdfUrl?: string;
  pdfFileName?: string;
  displayOrder?: number;
}

function mapPdfDocuments(
  rawItems: RawPdfDocument[] | null | undefined,
  fallbackPrefix: string,
  fallbackTitle: string
): PdfDocumentItem[] {
  if (!Array.isArray(rawItems)) return [];
  return rawItems
    .filter((item) => Boolean(item && (item.pdfUrl || item.coverImageUrl)))
    .map((item, idx) => ({
      id: item.id || `${fallbackPrefix}-${idx}`,
      title: item.title?.trim() || fallbackTitle,
      coverImageUrl: item.coverImageUrl || undefined,
      pdfUrl: item.pdfUrl || "",
      pdfFileName: item.pdfFileName || undefined,
      displayOrder: item.displayOrder,
    }));
}

interface RawSupporterDirectory {
  title?: string | null;
  lastUpdatedNote?: string | null;
}

interface RawSheetSupporterRow {
  serialNo?: unknown;
  name?: unknown;
  maskedEmail?: unknown;
}

interface RawSupportersSheetResponse {
  updatedAt?: unknown;
  totalCount?: unknown;
  supporters?: unknown;
}

function parseSupportersSheetResponse(payload: unknown): {
  supporters: SupporterRow[];
  totalCount: number;
} {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new Error("Invalid supporter directory JSON payload");
  }

  const data = payload as RawSupportersSheetResponse;
  if (data.supporters !== undefined && !Array.isArray(data.supporters)) {
    throw new Error("Invalid supporter directory supporters array");
  }

  const rawRows = Array.isArray(data.supporters) ? data.supporters : [];
  const supporters: SupporterRow[] = [];

  for (const rawItem of rawRows) {
    if (!rawItem || typeof rawItem !== "object" || Array.isArray(rawItem)) {
      continue;
    }

    const row = rawItem as RawSheetSupporterRow;
    const maskedEmail =
      typeof row.maskedEmail === "string" ? row.maskedEmail.trim() : "";
    if (!maskedEmail) {
      continue;
    }

    const name =
      typeof row.name === "string"
        ? row.name.trim().replace(/\s+/g, " ")
        : "";

    let serialNo: number;
    if (
      typeof row.serialNo === "number" &&
      Number.isFinite(row.serialNo) &&
      row.serialNo > 0
    ) {
      serialNo = Math.floor(row.serialNo);
    } else if (
      typeof row.serialNo === "string" &&
      /^\d+$/.test(row.serialNo.trim()) &&
      Number(row.serialNo.trim()) > 0
    ) {
      serialNo = Number(row.serialNo.trim());
    } else {
      serialNo = supporters.length + 1;
    }

    supporters.push({
      serialNo,
      name,
      maskedEmail,
    });
  }

  const rawTotalCount = data.totalCount;
  const totalCount =
    supporters.length === 0
      ? 0
      : typeof rawTotalCount === "number" &&
          Number.isFinite(rawTotalCount) &&
          rawTotalCount >= supporters.length
        ? Math.floor(rawTotalCount)
        : supporters.length;

  return { supporters, totalCount };
}

export async function loadSupporterDirectory(
  title: string = DEFAULT_SUPPORTER_DIRECTORY_TITLE,
  lastUpdatedNote?: string
): Promise<SupporterDirectoryData> {
  "use cache";
  cacheLife("minutes");
  cacheTag("campaign-data");

  const apiUrl = process.env.SUPPORTERS_SHEET_API_URL?.trim();
  if (!apiUrl) {
    return createEmptySupporterDirectory(title, lastUpdatedNote);
  }

  try {
    const response = await fetch(apiUrl, { redirect: "follow" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} fetching supporter directory`);
    }
    const payload = (await response.json()) as unknown;
    const parsed = parseSupportersSheetResponse(payload);
    return {
      title: title?.trim() || DEFAULT_SUPPORTER_DIRECTORY_TITLE,
      lastUpdatedNote: lastUpdatedNote?.trim() || undefined,
      supporters: parsed.supporters,
      totalCount: parsed.totalCount,
    };
  } catch (err) {
    console.warn("Failed to load or parse supporter directory:", err);
    return createEmptySupporterDirectory(title, lastUpdatedNote);
  }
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
      rawLetters,
      rawSupporterDirectory,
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
      sanityClient.fetch<RawPdfDocument[]>(officialLettersQuery, {}, fetchOptions),
      sanityClient.fetch<RawSupporterDirectory | null>(
        supporterDirectoryQuery,
        {},
        fetchOptions
      ),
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

    // Transform Official Letters (simplified 3-field schema)
    const officialLetters: OfficialLetterItem[] = mapPdfDocuments(
      rawLetters,
      "letter",
      "Official Letter"
    );

    const supporterDirectoryTitle =
      rawSupporterDirectory?.title?.trim() || DEFAULT_SUPPORTER_DIRECTORY_TITLE;
    const supporterDirectoryLastUpdatedNote =
      rawSupporterDirectory?.lastUpdatedNote?.trim() || undefined;

    const supporterDirectory = await loadSupporterDirectory(
      supporterDirectoryTitle,
      supporterDirectoryLastUpdatedNote
    );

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
      officialLetters,
      supporterDirectory,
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
