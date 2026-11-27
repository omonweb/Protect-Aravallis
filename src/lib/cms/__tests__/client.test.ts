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
    fetchMock.mockResolvedValueOnce([]); // citizenAppeals
    fetchMock.mockResolvedValueOnce(null); // citizenVideos
    fetchMock.mockResolvedValueOnce([]); // demoVideos
    fetchMock.mockResolvedValueOnce(null); // samplePosters

    const { getCampaignPageData } = await import("../client");
    const data = await getCampaignPageData();

    expect(data.isMockMode).toBe(false);
    expect(data.partnerNgos).toEqual([]);
    expect(data.regions).toEqual([]);
    expect(data.allAppeals).toEqual([]);
    expect(data.featuredAppeals).toEqual([]);
    expect(data.citizenVideos).toEqual([]);
    expect(data.featuredVideos).toEqual([]);
    expect(data.archiveVideos).toEqual([]);
    expect(data.demoVideos).toEqual([]);
    expect(data.samplePosters).toEqual([]);
    expect(data.siteSettings).toEqual(MOCK_SITE_SETTINGS);
  });

  it("keeps MOCK_SITE_SETTINGS scalar defaults when individual siteSettings fields are blank or null", async () => {
    fetchMock.mockResolvedValueOnce({
      campaignTitle: "CUSTOM TITLE",
      heroHeadline: "",
      hpcToEmail: null,
      hpcAppealDraftBody: null,
    });
    fetchMock.mockResolvedValue([]);

    const { getCampaignPageData } = await import("../client");
    const data = await getCampaignPageData();

    expect(data.isMockMode).toBe(false);
    expect(data.siteSettings.campaignTitle).toBe("CUSTOM TITLE");
    expect(data.siteSettings.heroHeadline).toBe(MOCK_SITE_SETTINGS.heroHeadline);
    expect(data.siteSettings.hpcToEmail).toBe(MOCK_SITE_SETTINGS.hpcToEmail);
    expect(data.siteSettings.hpcAppealDraftBody).toBe("");
  });

  it("returns isMockMode: false and empty collections when Sanity fetch throws while configured", async () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    fetchMock.mockRejectedValue(new Error("Network failure"));

    const { getCampaignPageData } = await import("../client");
    const data = await getCampaignPageData();

    expect(data.isMockMode).toBe(false);
    expect(data.partnerNgos).toEqual([]);
    expect(data.regions).toEqual([]);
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
      "https://play.google.com/store/apps/details?id=com.gpsmapcamera.gpsmapvideocamera"
    );
    expect(data.siteSettings.androidBackupApp.url).toBe(
      "https://play.google.com/store/apps/details?id=com.jeyluta.timestampcamerafree"
    );
    expect(data.siteSettings.iosPrimaryApp.url).toBe(
      "https://apps.apple.com/in/app/gps-map-video-camera-geotag/id1625067048"
    );
    expect(data.siteSettings.iosBackupApp.url).toBe(
      "https://apps.apple.com/in/app/timestamp-camera-basic/id840110184"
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
