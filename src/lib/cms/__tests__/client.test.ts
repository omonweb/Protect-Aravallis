import { vi, describe, it, expect, beforeEach, afterEach } from "vitest";
import { MOCK_CAMPAIGN_PAGE_DATA, MOCK_SITE_SETTINGS } from "../mockData";

const fetchMock = vi.fn();

vi.mock("next-sanity", () => ({
  createClient: vi.fn(() => ({
    fetch: fetchMock,
  })),
}));

describe("CMS client getCampaignPageData Unit Tests", () => {
  const originalProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const originalMockMode = process.env.NEXT_PUBLIC_SANITY_MOCK_MODE;
  const originalWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

  beforeEach(() => {
    vi.resetModules();
    fetchMock.mockReset();
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID = "test-project-id";
    delete process.env.NEXT_PUBLIC_SANITY_MOCK_MODE;
    delete process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  });

  afterEach(() => {
    if (originalProjectId === undefined) {
      delete process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    } else {
      process.env.NEXT_PUBLIC_SANITY_PROJECT_ID = originalProjectId;
    }
    if (originalMockMode === undefined) {
      delete process.env.NEXT_PUBLIC_SANITY_MOCK_MODE;
    } else {
      process.env.NEXT_PUBLIC_SANITY_MOCK_MODE = originalMockMode;
    }
    if (originalWhatsapp === undefined) {
      delete process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
    } else {
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER = originalWhatsapp;
    }
  });

  it("returns empty arrays (no MOCK_* fallbacks) when Sanity returns [] or null for collections", async () => {
    fetchMock.mockResolvedValue([]);
    fetchMock.mockResolvedValueOnce(null); // siteSettings
    fetchMock.mockResolvedValueOnce([]); // partnerNgos
    fetchMock.mockResolvedValueOnce(null); // regions
    fetchMock.mockResolvedValueOnce([]); // officialLetters
    fetchMock.mockResolvedValueOnce([]); // citizenAppeals
    fetchMock.mockResolvedValueOnce(null); // citizenVideos
    fetchMock.mockResolvedValueOnce([]); // demoVideos
    fetchMock.mockResolvedValueOnce(null); // samplePosters

    const { getCampaignPageData } = await import("../client");
    const data = await getCampaignPageData();

    expect(data.isMockMode).toBe(false);
    expect(data.partnerNgos).toEqual([]);
    expect(data.regions).toEqual([]);
    expect(data.officialLetters).toEqual([]);
    expect(data.allAppeals).toEqual([]);
    expect(data.citizenVideos).toEqual([]);
    expect(data.featuredVideos).toEqual([]);
    expect(data.archiveVideos).toEqual([]);
    expect(data.demoVideos).toEqual([]);
    expect(data.samplePosters).toEqual([]);
    expect(data.siteSettings).toEqual(MOCK_SITE_SETTINGS);
  });

  it("keeps MOCK_SITE_SETTINGS scalar defaults when fields are blank, but leaves unset social URLs and handles empty in live Sanity", async () => {
    fetchMock.mockResolvedValueOnce({
      campaignTitle: "CUSTOM TITLE",
      heroHeadline: "",
      hpcToEmail: null,
      hpcAppealDraftBody: null,
      instagramHandle: "",
      instagramUrl: "",
      xHandle: null,
      xUrl: null,
    });
    fetchMock.mockResolvedValue([]);

    const { getCampaignPageData } = await import("../client");
    const data = await getCampaignPageData();

    expect(data.isMockMode).toBe(false);
    expect(data.siteSettings.campaignTitle).toBe("CUSTOM TITLE");
    expect(data.siteSettings.heroHeadline).toBe(MOCK_SITE_SETTINGS.heroHeadline);
    expect(data.siteSettings.hpcToEmail).toBe(MOCK_SITE_SETTINGS.hpcToEmail);
    expect(data.siteSettings.hpcAppealDraftBody).toBe("");
    expect(data.siteSettings.instagramHandle).toBe("");
    expect(data.siteSettings.instagramUrl).toBe("");
    expect(data.siteSettings.xHandle).toBe("");
    expect(data.siteSettings.xUrl).toBe("");
  });

  it("maps live instagramHandle, instagramUrl, xHandle, xUrl, simplified officialLetters, and simplified citizenAppeals accurately", async () => {
    fetchMock.mockResolvedValueOnce({
      instagramHandle: "protect_aravallis",
      instagramUrl: "https://instagram.com/protect_aravallis",
      xHandle: "@protect_aravalli",
      xUrl: "https://x.com/protect_aravalli",
    }); // siteSettings
    fetchMock.mockResolvedValueOnce([]); // partnerNgos
    fetchMock.mockResolvedValueOnce([]); // regions
    fetchMock.mockResolvedValueOnce([
      {
        id: "letter-live-1",
        title: "Joint Memorandum to SC HPC (Endorsed by 50+ Organisations)",
        coverImageUrl: "https://cdn.sanity.io/images/proj/prod/thumb.jpg",
        pdfUrl: "https://cdn.sanity.io/files/proj/prod/letter-1.pdf",
        pdfFileName: "joint-memorandum.pdf",
        displayOrder: 1,
      },
    ]); // officialLetters
    fetchMock.mockResolvedValueOnce([
      {
        id: "appeal-pdf-only",
        title: "Kavita Rao — Protect Nahargarh Foothills",
        pdfUrl: "https://cdn.sanity.io/files/proj/prod/appeal-201.pdf",
        pdfFileName: "kavita-rao-appeal.pdf",
        displayOrder: 1,
      },
      {
        id: "appeal-with-cover",
        title: "Arjun Mehta — Gurugram Aquifers",
        coverImageUrl: "https://cdn.sanity.io/images/proj/prod/appeal-img.png",
        pdfUrl: "https://cdn.sanity.io/files/proj/prod/appeal-202.pdf",
        displayOrder: 2,
      },
    ]); // citizenAppeals
    fetchMock.mockResolvedValueOnce([]); // citizenVideos
    fetchMock.mockResolvedValueOnce([]); // demoVideos
    fetchMock.mockResolvedValueOnce([]); // samplePosters

    const { getCampaignPageData } = await import("../client");
    const data = await getCampaignPageData();

    expect(data.siteSettings.instagramHandle).toBe("protect_aravallis");
    expect(data.siteSettings.instagramUrl).toBe("https://instagram.com/protect_aravallis");
    expect(data.siteSettings.xHandle).toBe("@protect_aravalli");
    expect(data.siteSettings.xUrl).toBe("https://x.com/protect_aravalli");

    expect(data.officialLetters).toEqual([
      {
        id: "letter-live-1",
        title: "Joint Memorandum to SC HPC (Endorsed by 50+ Organisations)",
        coverImageUrl: "https://cdn.sanity.io/images/proj/prod/thumb.jpg",
        pdfUrl: "https://cdn.sanity.io/files/proj/prod/letter-1.pdf",
        pdfFileName: "joint-memorandum.pdf",
        displayOrder: 1,
      },
    ]);

    expect(data.allAppeals).toEqual([
      {
        id: "appeal-pdf-only",
        title: "Kavita Rao — Protect Nahargarh Foothills",
        coverImageUrl: undefined,
        pdfUrl: "https://cdn.sanity.io/files/proj/prod/appeal-201.pdf",
        pdfFileName: "kavita-rao-appeal.pdf",
        displayOrder: 1,
      },
      {
        id: "appeal-with-cover",
        title: "Arjun Mehta — Gurugram Aquifers",
        coverImageUrl: "https://cdn.sanity.io/images/proj/prod/appeal-img.png",
        pdfUrl: "https://cdn.sanity.io/files/proj/prod/appeal-202.pdf",
        pdfFileName: undefined,
        displayOrder: 2,
      },
    ]);
  });

  it("returns isMockMode: false and empty collections when Sanity fetch throws while configured", async () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    fetchMock.mockRejectedValue(new Error("Network failure"));

    const { getCampaignPageData } = await import("../client");
    const data = await getCampaignPageData();

    expect(data.isMockMode).toBe(false);
    expect(data.partnerNgos).toEqual([]);
    expect(data.regions).toEqual([]);
    expect(data.officialLetters).toEqual([]);
    expect(data.allAppeals).toEqual([]);
    expect(data.citizenVideos).toEqual([]);
    expect(data.demoVideos).toEqual([]);
    expect(data.samplePosters).toEqual([]);

    warnSpy.mockRestore();
  });

  it("prefers Sanity whatsappNumber over NEXT_PUBLIC_WHATSAPP_NUMBER and provides official GPS app defaults", async () => {
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER = "919415064311";
    fetchMock.mockResolvedValueOnce({
      whatsappNumber: "919111222333",
    });
    fetchMock.mockResolvedValue([]);

    const { getCampaignPageData } = await import("../client");
    const data = await getCampaignPageData();

    expect(data.siteSettings.whatsappNumber).toBe("919111222333");
    expect(data.siteSettings.androidPrimaryApp.url).toBe(
      "https://play.google.com/store/apps/details?id=com.gpsmapcamerastamplite.gpsmaplocationstamponphotos&hl=en_IN"
    );
    expect(data.siteSettings.iosPrimaryApp.url).toBe(
      "https://apps.apple.com/in/app/gps-map-camera-2026-geotag/id6475278760"
    );
  });

  it("returns MOCK_CAMPAIGN_PAGE_DATA when NEXT_PUBLIC_SANITY_MOCK_MODE is 'true'", async () => {
    process.env.NEXT_PUBLIC_SANITY_MOCK_MODE = "true";

    const { getCampaignPageData } = await import("../client");
    const data = await getCampaignPageData();

    expect(data.isMockMode).toBe(true);
    expect(data).toEqual(MOCK_CAMPAIGN_PAGE_DATA);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns MOCK_CAMPAIGN_PAGE_DATA when NEXT_PUBLIC_SANITY_PROJECT_ID is missing", async () => {
    delete process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;

    const { getCampaignPageData } = await import("../client");
    const data = await getCampaignPageData();

    expect(data.isMockMode).toBe(true);
    expect(data).toEqual(MOCK_CAMPAIGN_PAGE_DATA);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
