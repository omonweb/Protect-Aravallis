export type VideoSource =
  | { provider: "sanity"; url: string }
  | { provider: "mux"; playbackId: string };

export interface PartnerNgo {
  name: string;
  url?: string;
  order?: number;
}

export interface HeroFact {
  label: string;
  detail: string;
}

export interface StoreApp {
  name?: string;
  url?: string;
}

export interface SiteSettings {
  campaignTitle: string;
  eyebrow: string;
  heroHeadline: string;
  heroHeadlineHi?: string;
  heroSubheadline: string;
  heroSubheadlineHi?: string;
  heroImageUrl?: string;
  heroBackgroundImageUrl?: string;
  elevationHeading: string;
  elevationCoords: string;
  elevationNote: string;
  facts: HeroFact[];
  reportDeadlineNote?: string;
  navbarAppealCtaLabel?: string;
  navbarClipCtaLabel?: string;
  heroAppealCtaLabel?: string;
  heroClipCtaLabel?: string;
  heroVoicesCtaLabel?: string;
  coalitionEyebrow?: string;
  coalitionHeading?: string;
  appealsEyebrow?: string;
  appealsHeading?: string;
  appealsSubheading?: string;
  appealsSnapshotsHeading?: string;
  appealsSnapshotsSubheading?: string;
  hpcToEmail: string;
  hpcCcEmail: string;
  hpcAppealSubject: string;
  hpcAppealDraftBody: string;
  hpcConsentNote: string;
  voicesEyebrow?: string;
  voicesHeading?: string;
  voicesSubheading?: string;
  participateEyebrow?: string;
  participateHeading?: string;
  participateSubheading?: string;
  gpsLockNotice?: string;
  whatsappNumber: string;
  whatsappTemplate: string;
  androidPrimaryApp: StoreApp;
  iosPrimaryApp: StoreApp;
  footerEyebrow?: string;
  aboutText: string;
  aboutTextHi?: string;
  appealsDeskEmail: string;
  whatsappDisplayLabel: string;
  instagramHandle: string;
  instagramUrl: string;
  xHandle: string;
  xUrl: string;
}

export interface RegionItem {
  id: string;
  name: string;
  slug: string;
  group: "state" | "country";
  order?: number;
}

export interface PdfDocumentItem {
  id: string;
  title: string;
  coverImageUrl?: string;
  pdfUrl: string;
  pdfFileName?: string;
  displayOrder?: number;
}

export type OfficialLetterItem = PdfDocumentItem;

export type CitizenAppealItem = PdfDocumentItem;

export interface SupporterRow {
  id: string;
  name: string;
  location: string;
  searchText: string;
}

export interface ParsedSupportersResult {
  supporters: SupporterRow[];
  totalCount: number;
}

export interface SupporterDirectoryData extends ParsedSupportersResult {
  title: string;
  lastUpdatedNote?: string;
}

export interface CitizenVideoItem {
  id: string;
  contributorName: string;
  city: string;
  regionSlug: string;
  regionName: string;
  coordinates: string;
  recordedAt: string;
  quote: string;
  duration: number;
  posterTag?: string;
  videoSource: VideoSource;
  fallbackTone: [string, string];
  isFeatured: boolean;
  publishedAt?: string;
}

export interface DemoVideoItem {
  id: string;
  demoIndex: string;
  title: string;
  framingTip: string;
  posterTag: string;
  duration: number;
  videoSource: VideoSource;
  fallbackTone: [string, string];
  order?: number;
}

export interface SamplePosterItem {
  id: string;
  refCode: string;
  title: string;
  line1: string;
  line2: string;
  kicker: string;
  footer: string;
  bg: string;
  fg: string;
  accent: string;
  rule: string;
  previewImageUrl: string;
  pdfUrl: string;
  order?: number;
}

export interface CampaignPageData {
  isMockMode: boolean;
  siteSettings: SiteSettings;
  partnerNgos: PartnerNgo[];
  regions: RegionItem[];
  officialLetters: OfficialLetterItem[];
  supporterDirectory: SupporterDirectoryData;
  citizenVideos: CitizenVideoItem[];
  featuredVideos?: CitizenVideoItem[];
  archiveVideos?: CitizenVideoItem[];
  demoVideos: DemoVideoItem[];
  samplePosters: SamplePosterItem[];
}
