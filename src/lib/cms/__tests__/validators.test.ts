import { describe, it, expect } from "vitest";
import {
  buildAppealUrls,
  buildGmailComposeUrl,
  buildPdfDownloadUrl,
  buildWhatsAppUrl,
  formatSocialHandleLabel,
  formatWhatsAppNumber,
  GMAIL_CLIPBOARD_PLACEHOLDER,
  GMAIL_MAX_ENCODED_BODY_LENGTH,
  isValidHttpUrl,
  validateVideoAsset,
  filterAndPaginateVideos,
  paginateItems,
} from "../validators";

describe("validators.ts Unit Tests", () => {
  describe("buildAppealUrls", () => {
    it("properly constructs and URL-encodes Gmail and mailto URLs with single-line inputs", () => {
      const params = {
        toEmail: "hpc-aravalli@nic.in",
        ccEmail: "appeals@savearavalli.org",
        subject: "OBJECTION: Draft Aravalli Notification",
        body: "I am writing to register my formal objection.",
      };

      const { gmailUrl, mailtoUrl } = buildAppealUrls(params);

      // Verify Gmail URL
      expect(gmailUrl).toContain("https://mail.google.com/mail/?");
      expect(gmailUrl).toContain("view=cm");
      expect(gmailUrl).toContain("fs=1");
      expect(gmailUrl).toContain("to=hpc-aravalli%40nic.in");
      expect(gmailUrl).toContain("cc=appeals%40savearavalli.org");
      expect(gmailUrl).toContain("su=OBJECTION%3A+Draft+Aravalli+Notification");
      expect(gmailUrl).toContain("body=I+am+writing+to+register+my+formal+objection.");

      // Verify mailto URL
      expect(mailtoUrl.startsWith("mailto:hpc-aravalli%40nic.in?")).toBe(true);
      expect(mailtoUrl).toContain("cc=appeals%40savearavalli.org");
      expect(mailtoUrl).toContain("subject=OBJECTION%3A%20Draft%20Aravalli%20Notification");
      expect(mailtoUrl).toContain("body=I%20am%20writing%20to%20register%20my%20formal%20objection.");
    });

    it("handles multiline body, newlines, and special characters correctly", () => {
      const multilineBody = `Hon'ble High-Powered Committee,

I demand the withdrawal of the draft notification.
Special characters: & ? = # % / "quotes" 100m.

Sincerely,
Concerned Citizen`;

      const params = {
        toEmail: "committee@moefcc.gov.in",
        ccEmail: "desk@savearavalli.org",
        subject: "Save Aravallis: 100m cutoff & mining",
        body: multilineBody,
      };

      const { gmailUrl, mailtoUrl } = buildAppealUrls(params);

      // Gmail URL uses URLSearchParams
      const parsedGmail = new URL(gmailUrl);
      expect(parsedGmail.searchParams.get("view")).toBe("cm");
      expect(parsedGmail.searchParams.get("fs")).toBe("1");
      expect(parsedGmail.searchParams.get("to")).toBe("committee@moefcc.gov.in");
      expect(parsedGmail.searchParams.get("cc")).toBe("desk@savearavalli.org");
      expect(parsedGmail.searchParams.get("su")).toBe("Save Aravallis: 100m cutoff & mining");
      expect(parsedGmail.searchParams.get("body")).toBe(multilineBody);

      // mailto URL uses encodeURIComponent
      expect(mailtoUrl).toContain("mailto:committee%40moefcc.gov.in?");
      expect(mailtoUrl).toContain("cc=desk%40savearavalli.org");
      expect(mailtoUrl).toContain("subject=" + encodeURIComponent("Save Aravallis: 100m cutoff & mining"));
      expect(mailtoUrl).toContain("body=" + encodeURIComponent(multilineBody));
    });

    it("safely handles null, undefined, empty, and 'null' body without coercing to 'null'", () => {
      const cases = [
        { body: null },
        { body: undefined },
        { body: "" },
        { body: "null" },
      ];

      for (const item of cases) {
        const { gmailUrl, mailtoUrl } = buildAppealUrls({
          toEmail: "hpc@gov.in",
          ccEmail: "desk@savearavalli.org",
          subject: "Objection",
          body: item.body as string | null | undefined,
        });

        // Gmail URL should have body= (empty) and NOT body=null
        const parsedGmail = new URL(gmailUrl);
        expect(parsedGmail.searchParams.get("body")).toBe("");
        expect(gmailUrl).not.toContain("body=null");

        // mailto URL should have body= (empty) and NOT body=null
        expect(mailtoUrl).toContain("body=");
        expect(mailtoUrl).not.toContain("body=null");
      }
    });

    it("uses clipboard placeholder in Gmail URL and keeps URL well under 1000 chars for ~11,000-character appeal bodies while preserving full mailto body", () => {
      const longAppealBody =
        "Respected Chairperson and Members of the High-Powered Committee,\n\n" +
        "We demand complete ecological protection of the Aravalli Biosphere Reserve across all four states. ".repeat(115) +
        "\n\nSincerely,\nConcerned Citizen";

      expect(longAppealBody.length).toBeGreaterThan(10500);

      const { gmailUrl, mailtoUrl } = buildAppealUrls({
        toEmail: "mshpcaravalli@gmail.com",
        ccEmail: "appeals@savearavalli.org",
        subject: "Citizen Representation: Reject the 100-Metre Cutoff & Protect the Entire Aravalli Range",
        body: longAppealBody,
      });

      const parsedGmail = new URL(gmailUrl);
      expect(parsedGmail.searchParams.get("view")).toBe("cm");
      expect(parsedGmail.searchParams.get("fs")).toBe("1");
      expect(parsedGmail.searchParams.get("to")).toBe("mshpcaravalli@gmail.com");
      expect(parsedGmail.searchParams.get("cc")).toBe("appeals@savearavalli.org");
      expect(parsedGmail.searchParams.get("body")).toBe(GMAIL_CLIPBOARD_PLACEHOLDER);
      expect(gmailUrl.length).toBeLessThan(1000);

      // Mobile mailto link must still carry the full body untouched
      expect(mailtoUrl).toContain("body=" + encodeURIComponent(longAppealBody));
    });

    it("switches from direct body to placeholder exactly at the 1500 URL-encoded character threshold", () => {
      const justUnder = "a".repeat(GMAIL_MAX_ENCODED_BODY_LENGTH - 1);
      const atLimit = "a".repeat(GMAIL_MAX_ENCODED_BODY_LENGTH);

      const shortGmailUrl = buildGmailComposeUrl({
        toEmail: "hpc@gov.in",
        ccEmail: "appeals@savearavalli.org",
        subject: "Appeal",
        body: justUnder,
      });
      expect(new URL(shortGmailUrl).searchParams.get("body")).toBe(justUnder);

      const longGmailUrl = buildGmailComposeUrl({
        toEmail: "hpc@gov.in",
        ccEmail: "appeals@savearavalli.org",
        subject: "Appeal",
        body: atLimit,
      });
      expect(new URL(longGmailUrl).searchParams.get("body")).toBe(GMAIL_CLIPBOARD_PLACEHOLDER);
      expect(longGmailUrl.length).toBeLessThan(1000);
    });
  });

  describe("buildWhatsAppUrl", () => {
    it("strips non-digits from phone number and properly URL-encodes message", () => {
      const phone = "+91 (98765) 43210";
      const message = "Hi Save Aravalli Team!\nHere is my 10s video from Gurugram: coordinates & proof.";

      const url = buildWhatsAppUrl(phone, message);

      expect(url).toBe(
        `https://wa.me/919876543210?text=${encodeURIComponent(message)}`
      );
      expect(url).not.toContain("+");
      expect(url).not.toContain("(");
      expect(url).not.toContain(")");
      expect(url).not.toContain(" ");
      expect(url.startsWith("https://wa.me/919876543210?text=")).toBe(true);
    });

    it("handles already clean numbers and empty strings cleanly", () => {
      const url = buildWhatsAppUrl("919999999999", "Test");
      expect(url).toBe("https://wa.me/919999999999?text=Test");
    });
  });

  describe("formatWhatsAppNumber", () => {
    it("formats 12-digit Indian numbers, 10-digit numbers, and international numbers cleanly", () => {
      expect(formatWhatsAppNumber("919415064311")).toBe("+91 94150 64311");
      expect(formatWhatsAppNumber("+91 (98765) 43210")).toBe("+91 98765 43210");
      expect(formatWhatsAppNumber("9876543210")).toBe("+91 98765 43210");
      expect(formatWhatsAppNumber("14155552671")).toBe("+14155552671");
      expect(formatWhatsAppNumber("")).toBe("");
    });
  });

  describe("validateVideoAsset", () => {
    const MAX_SIZE = 8 * 1024 * 1024; // 8 MB

    it("accepts valid video/mp4 within 8 MB limit", () => {
      const result = validateVideoAsset({
        mimeType: "video/mp4",
        size: 5 * 1024 * 1024, // 5 MB
      });
      expect(result.valid).toBe(true);
      expect(result.error).toBeUndefined();
    });

    it("accepts valid video/mp4 at exact 8 MB boundary", () => {
      const result = validateVideoAsset({
        mimeType: "video/mp4",
        size: MAX_SIZE,
      });
      expect(result.valid).toBe(true);
      expect(result.error).toBeUndefined();
    });

    it("rejects non-mp4 MIME types such as .mov (video/quicktime)", () => {
      const resultMov = validateVideoAsset({
        mimeType: "video/quicktime",
        size: 2 * 1024 * 1024,
      });
      expect(resultMov.valid).toBe(false);
      expect(resultMov.error).toContain("Only MP4 videos");

      const resultAvi = validateVideoAsset({
        mimeType: "video/x-msvideo",
        size: 2 * 1024 * 1024,
      });
      expect(resultAvi.valid).toBe(false);
      expect(resultAvi.error).toContain("Only MP4 videos");
    });

    it("rejects video/mp4 files exceeding 8 MB limit", () => {
      const result = validateVideoAsset({
        mimeType: "video/mp4",
        size: MAX_SIZE + 1024, // 8 MB + 1 KB
      });
      expect(result.valid).toBe(false);
      expect(result.error).toContain("Video size exceeds 8 MB limit");
    });

    it("handles missing optional parameters cleanly", () => {
      const emptyResult = validateVideoAsset({});
      expect(emptyResult.valid).toBe(true);
    });
  });

  describe("filterAndPaginateVideos", () => {
    const sampleVideos = [
      { id: "1", title: "NCR Video", regionSlug: "delhi-ncr" },
      { id: "2", title: "Haryana Video 1", regionSlug: "haryana" },
      { id: "3", title: "Haryana Video 2", regionSlug: "haryana" },
      { id: "4", title: "Rajasthan Video 1", regionSlug: "rajasthan" },
      { id: "5", title: "Rajasthan Video 2", regionSlug: "rajasthan" },
      { id: "6", title: "Gujarat Video 1", regionSlug: "gujarat" },
      { id: "7", title: "Gujarat Video 2", regionSlug: "gujarat" },
    ];

    it("returns all items when region is 'All', undefined, or null", () => {
      const resAll = filterAndPaginateVideos(sampleVideos, "All");
      expect(resAll.total).toBe(7);
      expect(resAll.items.length).toBe(7);
      expect(resAll.hasMore).toBe(false);

      const resNull = filterAndPaginateVideos(sampleVideos, null);
      expect(resNull.total).toBe(7);
      expect(resNull.items.length).toBe(7);

      const resUndefined = filterAndPaginateVideos(sampleVideos, undefined);
      expect(resUndefined.total).toBe(7);
      expect(resUndefined.items.length).toBe(7);
    });

    it("filters correctly for all 4 Aravalli region slugs", () => {
      const ncr = filterAndPaginateVideos(sampleVideos, "delhi-ncr");
      expect(ncr.total).toBe(1);
      expect(ncr.items[0].regionSlug).toBe("delhi-ncr");

      const haryana = filterAndPaginateVideos(sampleVideos, "haryana");
      expect(haryana.total).toBe(2);
      expect(haryana.items.every((v) => v.regionSlug === "haryana")).toBe(true);

      const rajasthan = filterAndPaginateVideos(sampleVideos, "rajasthan");
      expect(rajasthan.total).toBe(2);
      expect(rajasthan.items.every((v) => v.regionSlug === "rajasthan")).toBe(true);

      const gujarat = filterAndPaginateVideos(sampleVideos, "gujarat");
      expect(gujarat.total).toBe(2);
      expect(gujarat.items.every((v) => v.regionSlug === "gujarat")).toBe(true);
    });

    it("handles case-insensitivity in region slugs", () => {
      const mixed = filterAndPaginateVideos(sampleVideos, "Delhi-NCR");
      expect(mixed.total).toBe(1);
      expect(mixed.items[0].id).toBe("1");
    });

    it("returns empty items when region has no match", () => {
      const empty = filterAndPaginateVideos(sampleVideos, "kerala");
      expect(empty.total).toBe(0);
      expect(empty.items.length).toBe(0);
      expect(empty.hasMore).toBe(false);
    });

    it("applies progressive slicing and sets hasMore flag correctly", () => {
      const paged = filterAndPaginateVideos(sampleVideos, "All", 3);
      expect(paged.total).toBe(7);
      expect(paged.items.length).toBe(3);
      expect(paged.hasMore).toBe(true);

      const secondPage = filterAndPaginateVideos(sampleVideos, "All", 7);
      expect(secondPage.items.length).toBe(7);
      expect(secondPage.hasMore).toBe(false);

      const overflowPage = filterAndPaginateVideos(sampleVideos, "All", 10);
      expect(overflowPage.items.length).toBe(7);
      expect(overflowPage.hasMore).toBe(false);
    });
  });

  describe("paginateItems", () => {
    const list = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    it("slices array according to limit and calculates hasMore", () => {
      const res = paginateItems(list, 4);
      expect(res.items).toEqual([1, 2, 3, 4]);
      expect(res.total).toBe(10);
      expect(res.hasMore).toBe(true);

      const fullRes = paginateItems(list, 10);
      expect(fullRes.items.length).toBe(10);
      expect(fullRes.hasMore).toBe(false);

      const beyondRes = paginateItems(list, 15);
      expect(beyondRes.items.length).toBe(10);
      expect(beyondRes.hasMore).toBe(false);
    });

    it("handles empty arrays cleanly", () => {
      const emptyRes = paginateItems([], 5);
      expect(emptyRes.items).toEqual([]);
      expect(emptyRes.total).toBe(0);
      expect(emptyRes.hasMore).toBe(false);
    });
  });

  describe("buildPdfDownloadUrl", () => {
    it("appends ?dl= query param for Sanity CDN URLs and passes through local URLs", () => {
      expect(
        buildPdfDownloadUrl(
          "https://cdn.sanity.io/files/abc/production/letter.pdf",
          "aravalli-letter.pdf"
        )
      ).toBe("https://cdn.sanity.io/files/abc/production/letter.pdf?dl=aravalli-letter.pdf");

      expect(
        buildPdfDownloadUrl("https://cdn.sanity.io/files/abc/production/letter.pdf")
      ).toBe("https://cdn.sanity.io/files/abc/production/letter.pdf?dl=");

      expect(buildPdfDownloadUrl("/mock/letters/test.pdf", "test.pdf")).toBe(
        "/mock/letters/test.pdf"
      );
      expect(buildPdfDownloadUrl("")).toBe("");
      expect(buildPdfDownloadUrl(null)).toBe("");
    });
  });

  describe("isValidHttpUrl", () => {
    it("validates http and https URLs while rejecting empty or unsafe strings", () => {
      expect(isValidHttpUrl("https://instagram.com/savearavalli")).toBe(true);
      expect(isValidHttpUrl("http://x.com/savearavalli")).toBe(true);
      expect(isValidHttpUrl("  https://example.org/test  ")).toBe(true);
      expect(isValidHttpUrl("")).toBe(false);
      expect(isValidHttpUrl(null)).toBe(false);
      expect(isValidHttpUrl("javascript:alert(1)")).toBe(false);
      expect(isValidHttpUrl("not-a-url")).toBe(false);
    });
  });

  describe("formatSocialHandleLabel", () => {
    it("normalizes non-empty handles to a single leading @ without @@ duplication", () => {
      expect(formatSocialHandleLabel("savearavalli", "https://instagram.com/savearavalli", "Instagram")).toBe("@savearavalli");
      expect(formatSocialHandleLabel("@savearavalli", "https://instagram.com/savearavalli", "Instagram")).toBe("@savearavalli");
      expect(formatSocialHandleLabel("  @@protect_aravalli  ", "https://x.com/protect_aravalli", "X")).toBe("@protect_aravalli");
    });

    it("extracts profile handle from URL or falls back cleanly when handle is blank", () => {
      expect(formatSocialHandleLabel("", "https://instagram.com/aravalli_org/", "Instagram")).toBe("@aravalli_org");
      expect(formatSocialHandleLabel(null, "https://x.com/savearavalli", "X")).toBe("@savearavalli");
      expect(formatSocialHandleLabel("", "https://instagram.com", "Instagram")).toBe("Instagram");
      expect(formatSocialHandleLabel("   ", "https://x.com/i/flow/login", "X")).toBe("X");
    });
  });
});
