import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const sendGAEventMock = vi.fn();

vi.mock("@next/third-parties/google", () => ({
  sendGAEvent: (...args: unknown[]) => sendGAEventMock(...args),
}));

import { trackCampaignEvent } from "../analytics";

describe("trackCampaignEvent", () => {
  const originalEnv = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const originalWindow = globalThis.window;

  beforeEach(() => {
    sendGAEventMock.mockReset();
  });

  afterEach(() => {
    if (originalEnv === undefined) {
      delete process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
    } else {
      process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = originalEnv;
    }

    if (originalWindow === undefined) {
      delete (globalThis as { window?: unknown }).window;
    } else {
      (globalThis as { window?: unknown }).window = originalWindow;
    }
  });

  it("no-ops when window is unavailable (SSR / Node)", () => {
    delete (globalThis as { window?: unknown }).window;
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = "G-TEST12345";

    trackCampaignEvent("appeal_draft_copied", { location: "gmail_cta" });

    expect(sendGAEventMock).not.toHaveBeenCalled();
  });

  it("no-ops when NEXT_PUBLIC_GA_MEASUREMENT_ID is unset or blank", () => {
    (globalThis as { window?: unknown }).window = {};
    delete process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

    trackCampaignEvent("appeal_draft_copied", { location: "copy_draft_button" });
    expect(sendGAEventMock).not.toHaveBeenCalled();

    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = "   ";
    trackCampaignEvent("poster_downloaded", { poster_title: "Protect the Ridge" });
    expect(sendGAEventMock).not.toHaveBeenCalled();
  });

  it("forwards all 3 campaign event types to sendGAEvent when configured in browser", () => {
    (globalThis as { window?: unknown }).window = {};
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = "G-TEST12345";

    trackCampaignEvent("appeal_draft_copied", { location: "gmail_cta" });
    trackCampaignEvent("document_pdf_action", {
      category: "official_letter",
      action: "view",
    });
    trackCampaignEvent("document_pdf_action", {
      category: "citizen_appeal",
      action: "download",
    });
    trackCampaignEvent("poster_downloaded", {
      poster_title: "Aravalli Poster 01",
    });

    expect(sendGAEventMock).toHaveBeenCalledTimes(4);
    expect(sendGAEventMock).toHaveBeenNthCalledWith(
      1,
      "event",
      "appeal_draft_copied",
      { location: "gmail_cta" }
    );
    expect(sendGAEventMock).toHaveBeenNthCalledWith(
      2,
      "event",
      "document_pdf_action",
      { category: "official_letter", action: "view" }
    );
    expect(sendGAEventMock).toHaveBeenNthCalledWith(
      3,
      "event",
      "document_pdf_action",
      { category: "citizen_appeal", action: "download" }
    );
    expect(sendGAEventMock).toHaveBeenNthCalledWith(
      4,
      "event",
      "poster_downloaded",
      { poster_title: "Aravalli Poster 01" }
    );
  });

  it("swallows unexpected errors thrown by sendGAEvent", () => {
    (globalThis as { window?: unknown }).window = {};
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = "G-TEST12345";
    sendGAEventMock.mockImplementationOnce(() => {
      throw new Error("GA blocked");
    });

    expect(() =>
      trackCampaignEvent("poster_downloaded", { poster_title: "Safe Poster" })
    ).not.toThrow();
  });
});
