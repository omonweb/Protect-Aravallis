import { vi, describe, it, expect, beforeEach, afterEach } from "vitest";
import { MOCK_CAMPAIGN_PAGE_DATA, MOCK_SITE_SETTINGS } from "../mockData";

const fetchMock = vi.fn();

vi.mock("next/cache", () => ({
  cacheLife: vi.fn(),
  cacheTag: vi.fn(),
}));

vi.mock("next-sanity", () => ({
  createClient: vi.fn(() => ({
    fetch: fetchMock,
  })),
}));

describe("CMS client getCampaignPageData Unit Tests", () => {
  const originalProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const originalMockMode = process.env.NEXT_PUBLIC_SANITY_MOCK_MODE;
  const originalWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const originalSupportersSheetUrl = process.env.SUPPORTERS_SHEET_API_URL;
  const originalFetch = global.fetch;

  beforeEach(() => {
    vi.resetModules();
    fetchMock.mockReset();
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID = "test-project-id";
    delete process.env.NEXT_PUBLIC_SANITY_MOCK_MODE;
    delete process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
    delete process.env.SUPPORTERS_SHEET_API_URL;
  });

  afterEach(() => {
    global.fetch = originalFetch;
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
    if (originalSupportersSheetUrl === undefined) {
      delete process.env.SUPPORTERS_SHEET_API_URL;
    } else {
      process.env.SUPPORTERS_SHEET_API_URL = originalSupportersSheetUrl;
    }
  });

  it("returns empty arrays (no MOCK_* fallbacks) when Sanity returns [] or null for collections", async () => {
    fetchMock.mockResolvedValue([]);
    fetchMock.mockResolvedValueOnce(null); // siteSettings
    fetchMock.mockResolvedValueOnce([]); // partnerNgos
    fetchMock.mockResolvedValueOnce(null); // regions
    fetchMock.mockResolvedValueOnce([]); // officialLetters
    fetchMock.mockResolvedValueOnce(null); // supporterDirectory
    fetchMock.mockResolvedValueOnce(null); // citizenVideos
    fetchMock.mockResolvedValueOnce([]); // demoVideos
    fetchMock.mockResolvedValueOnce(null); // samplePosters

    const { getCampaignPageData } = await import("../client");
    const data = await getCampaignPageData();

    expect(data.isMockMode).toBe(false);
    expect(data.partnerNgos).toEqual([]);
    expect(data.regions).toEqual([]);
    expect(data.officialLetters).toEqual([]);
    expect(data.supporterDirectory).toEqual({
      title: "Citizens Supporting the Aravallis",
      lastUpdatedNote: undefined,
      supporters: [],
      totalCount: 0,
    });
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
    fetchMock.mockResolvedValueOnce([]); // partnerNgos
    fetchMock.mockResolvedValueOnce([]); // regions
    fetchMock.mockResolvedValueOnce([]); // officialLetters
    fetchMock.mockResolvedValueOnce(null); // supporterDirectory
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

  it("maps live instagramHandle, instagramUrl, xHandle, xUrl, simplified officialLetters, and Google Sheet supporterDirectory accurately", async () => {
    process.env.SUPPORTERS_SHEET_API_URL = "https://script.google.com/macros/s/test-sheet/exec";
    const globalFetchSpy = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        updatedAt: "2026-12-06T12:00:00Z",
        totalCount: 3,
        supporters: [
          { serialNo: 1, name: "  Kavita   Rao ", maskedEmail: "ka***o@example.com" },
          { serialNo: 2, name: "", maskedEmail: "ar***a@example.com" },
          { serialNo: 3, maskedEmail: "no***e@example.com" },
          { serialNo: 4, name: "Missing Email", maskedEmail: "   " },
          null,
        ],
      }),
    } as unknown as Response);
    global.fetch = globalFetchSpy;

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
    fetchMock.mockResolvedValueOnce({
      title: "Citizens Supporting the Aravallis",
      lastUpdatedNote: "Updated December 2026",
    }); // supporterDirectory
    fetchMock.mockResolvedValueOnce([]); // citizenVideos
    fetchMock.mockResolvedValueOnce([]); // demoVideos
    fetchMock.mockResolvedValueOnce([]); // samplePosters

    const { getCampaignPageData } = await import("../client");
    const data = await getCampaignPageData();

    expect(globalFetchSpy).toHaveBeenCalledWith(
      "https://script.google.com/macros/s/test-sheet/exec",
      { redirect: "follow" }
    );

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

    expect(data.supporterDirectory).toEqual({
      title: "Citizens Supporting the Aravallis",
      lastUpdatedNote: "Updated December 2026",
      totalCount: 3,
      supporters: [
        {
          serialNo: 1,
          name: "Kavita Rao",
          maskedEmail: "ka***o@example.com",
        },
        {
          serialNo: 2,
          name: "",
          maskedEmail: "ar***a@example.com",
        },
        {
          serialNo: 3,
          name: "",
          maskedEmail: "no***e@example.com",
        },
      ],
    });
  });

  it("returns an empty supporterDirectory gracefully without fetching when SUPPORTERS_SHEET_API_URL is missing", async () => {
    delete process.env.SUPPORTERS_SHEET_API_URL;
    const globalFetchSpy = vi.fn();
    global.fetch = globalFetchSpy;

    const { loadSupporterDirectory } = await import("../client");
    const directory = await loadSupporterDirectory("Citizens Supporting the Aravallis", "Updated December 2026");

    expect(globalFetchSpy).not.toHaveBeenCalled();
    expect(directory).toEqual({
      title: "Citizens Supporting the Aravallis",
      lastUpdatedNote: "Updated December 2026",
      supporters: [],
      totalCount: 0,
    });
  });

  it("falls back to an empty supporterDirectory when Google Sheet JSON fetch fails or returns non-ok status without breaking the page", async () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    process.env.SUPPORTERS_SHEET_API_URL = "https://script.google.com/macros/s/test-sheet/exec";
    global.fetch = vi.fn().mockRejectedValue(new Error("Sheet fetch failed"));

    fetchMock.mockResolvedValueOnce(null); // siteSettings
    fetchMock.mockResolvedValueOnce([]); // partnerNgos
    fetchMock.mockResolvedValueOnce([]); // regions
    fetchMock.mockResolvedValueOnce([]); // officialLetters
    fetchMock.mockResolvedValueOnce({
      title: "Endorsees List",
      lastUpdatedNote: "Updated December 2026",
    }); // supporterDirectory
    fetchMock.mockResolvedValue([]);

    const { getCampaignPageData, loadSupporterDirectory } = await import("../client");
    const data = await getCampaignPageData();

    expect(data.isMockMode).toBe(false);
    expect(data.supporterDirectory).toEqual({
      title: "Endorsees List",
      lastUpdatedNote: "Updated December 2026",
      supporters: [],
      totalCount: 0,
    });

    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 503,
    } as unknown as Response);

    const httpErrorDirectory = await loadSupporterDirectory("Endorsees List");
    expect(httpErrorDirectory).toEqual({
      title: "Endorsees List",
      lastUpdatedNote: undefined,
      supporters: [],
      totalCount: 0,
    });

    warnSpy.mockRestore();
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
    expect(data.supporterDirectory).toEqual({
      title: "Citizens Supporting the Aravallis",
      lastUpdatedNote: undefined,
      supporters: [],
      totalCount: 0,
    });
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
    fetchMock.mockResolvedValueOnce([]); // partnerNgos
    fetchMock.mockResolvedValueOnce([]); // regions
    fetchMock.mockResolvedValueOnce([]); // officialLetters
    fetchMock.mockResolvedValueOnce(null); // supporterDirectory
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
