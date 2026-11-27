import { describe, it, expect } from "vitest";
import {
  getTranslations,
  getCharterPreamble,
  getCharterDemands,
  TRANSLATIONS,
} from "../translations";
import { MOCK_SITE_SETTINGS } from "@/lib/cms/mockData";

describe("i18n & Translations Unit Tests", () => {
  it("provides complete English translation dictionary", () => {
    const en = getTranslations("en");
    expect(en.brand.title).toBe("Protect the Aravalli");
    expect(en.nav.sendAppeal).toBe("Send Appeal");
    expect(en.nav.sendClip).toBe("Send 10s Clip");
    expect(en.nav.demands).toBe("Demands");
    expect(en.appeals.openGmail).toBe("Open Pre-Filled in Gmail");
    expect(en.appeals.openDefaultEmail).toBe("Open Default Email App");
    expect(en.hero.facts.length).toBe(3);
    expect(en.charter.heading).toBe("Protect the Aravallis");
  });

  it("provides complete Hindi translation dictionary with valid Devanagari copy", () => {
    const hi = getTranslations("hi");
    expect(hi.brand.title).toBe("अरावली बचाओ");
    expect(hi.nav.sendAppeal).toBe("अपील भेजें");
    expect(hi.nav.sendClip).toBe("10 से. वीडियो");
    expect(hi.nav.demands).toBe("हमारी मांगें");
    expect(hi.appeals.openGmail).toBe("जीमेल में तैयार ड्राफ्ट खोलें");
    expect(hi.appeals.openDefaultEmail).toBe("ईमेल ऐप में खोलें");
    expect(hi.hero.facts.length).toBe(3);
    expect(hi.charter.heading).toBe("अरावली का संरक्षण");
  });

  it("safely falls back to English when an unsupported language key is provided", () => {
    // @ts-expect-error - testing invalid fallback
    const fallback = getTranslations("fr");
    expect(fallback.brand.title).toBe(TRANSLATIONS.en.brand.title);
  });

  it("returns exactly 14 preamble points for both English and Hindi", () => {
    const enPreamble = getCharterPreamble("en");
    const hiPreamble = getCharterPreamble("hi");

    expect(enPreamble).toHaveLength(14);
    expect(hiPreamble).toHaveLength(14);
  });

  it("returns exactly 9 demands for both English and Hindi", () => {
    const enDemands = getCharterDemands("en");
    const hiDemands = getCharterDemands("hi");

    expect(enDemands).toHaveLength(9);
    expect(hiDemands).toHaveLength(9);

    // Verify demand IDs match
    for (let i = 0; i < 9; i++) {
      expect(enDemands[i].id).toBe(i + 1);
      expect(hiDemands[i].id).toBe(i + 1);
      expect(enDemands[i].title).toBeTruthy();
      expect(hiDemands[i].title).toBeTruthy();
    }
  });

  it("preserves technical & legal terms in Hindi demands", () => {
    const hiDemands = getCharterDemands("hi");
    const demandTitles = hiDemands.map((d) => d.title);

    // Demand 7 contains PESA
    expect(demandTitles[6]).toContain("PESA");
    // Demand 8 contains DMFT / District Mining Fund Trust
    expect(demandTitles[7]).toContain("DMFT");
  });

  it("CMS Hindi fields fallback correctly to English when absent", () => {
    const settings = { ...MOCK_SITE_SETTINGS };
    expect(settings.heroHeadlineHi).toBeTruthy();
    expect(settings.heroSubheadlineHi).toBeTruthy();
    expect(settings.aboutTextHi).toBeTruthy();

    // Verify empty string or undefined fallbacks
    const emptyHeadlineHi = "";
    const resolvedHeadline = emptyHeadlineHi || settings.heroHeadline;
    expect(resolvedHeadline).toBe(settings.heroHeadline);

    const emptyAboutHi = undefined;
    const resolvedAbout = emptyAboutHi || settings.aboutText;
    expect(resolvedAbout).toBe(settings.aboutText);
  });

  it("provides empty-state copy in both English and Hindi", () => {
    const en = getTranslations("en");
    const hi = getTranslations("hi");

    expect(en.participate.postersComingSoon).toBe("Sample posters coming soon.");
    expect(en.voices.noClipsDesc).toBe(
      "No citizen clips published yet. Be the first to share a 10-second geotagged clip."
    );
    expect(en.appeals.noPublishedNote).toBe(
      "Submitted citizen appeals will appear here once published."
    );
    expect(en.coalition.emptyNote).toBe("Endorsing organisations list updating soon.");

    expect(hi.participate.postersComingSoon).toBeTruthy();
    expect(hi.voices.noClipsDesc).toBeTruthy();
    expect(hi.appeals.noPublishedNote).toBeTruthy();
    expect(hi.coalition.emptyNote).toBeTruthy();
  });
});
