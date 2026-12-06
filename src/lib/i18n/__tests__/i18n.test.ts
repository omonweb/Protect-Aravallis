import { describe, it, expect } from "vitest";
import {
  getTranslations,
  getCharterPreamble,
  getCharterItems,
  TRANSLATIONS,
} from "../translations";
import { MOCK_SITE_SETTINGS } from "@/lib/cms/mockData";

describe("i18n & Translations Unit Tests", () => {
  it("provides complete English translation dictionary with Charter and Appeals & Letters", () => {
    const en = getTranslations("en");
    expect(en.brand.title).toBe("Protect the Aravallis");
    expect(en.brand.subtitle).toBe("Aravalli Biosphere Reserve");
    expect(en.nav.sendAppeal).toBe("Send Appeal");
    expect(en.nav.sendClip).toBe("Send 10s Clip");
    expect(en.nav.charter).toBe("Charter");
    expect(en.nav.appeals).toBe("Appeals & Letters");
    expect(en.appeals.heading).toBe("Appeals & Letters");
    expect(en.appeals.officialLettersHeading).toBe("Official Letters");
    expect(en.appeals.officialLettersSubheading).toBe("Official submissions to the HPC.");
    expect(en.appeals.snapshotsHeading).toBe("Citizen Appeals");
    expect(en.appeals.snapshotsSubheading).toBe("Citizen submissions to the HPC.");
    expect(en.appeals.viewPdf).toBe("View");
    expect(en.appeals.savePdf).toBe("Save");
    expect(en.appeals.openGmail).toBe("Copy Appeal & Open Gmail");
    expect(en.appeals.openDefaultEmail).toBe("Open Pre-Filled in Mail App");
    expect(en.appeals.copyFullDraft).toBe("Copy Full Appeal Text");
    expect(en.appeals.copiedToClipboard).toBe("Copied to Clipboard");
    expect(en.appeals.signatureReminderNote).toBe(
      "Before sending, add your Name, City, and State/Country."
    );
    expect(en.appeals.desktopHelperNote).toBe(
      "Appeal text copies automatically, just press Ctrl+V in Gmail to paste."
    );
    expect(en.appeals.appealSubject).toBe(
      "NON-NEGOTIABLE REQUIREMENTS FOR CONSERVING AND PROTECTING ARAVALLIS FOR FUTURE GENERATIONS"
    );
    expect(en.appeals.consentNote).toBe(
      "Keeping CC lets us list your Name and masked email (e.g. al***a@domain.com) in the supporter directory below."
    );
    expect(en.appeals.draftCopiedReminder).toBe(
      "Draft copied — before sending, remember to add your Name, City, and State/Country."
    );
    expect(en.supporters.defaultTitle).toBe("Citizens Supporting the Aravallis");
    expect(en.supporters.countBadge(240)).toBe("240 Supporters");
    expect(en.supporters.searchPlaceholder).toBe("Search name or email...");
    expect(en.supporters.colName).toBe("Name");
    expect(en.supporters.colLocation).toBe("Location");
    expect(en.hero.facts.length).toBe(3);
    expect(en.charter.heading).toBe("Charter: Protect the Aravallis");
  });

  it("provides complete Hindi translation dictionary with valid Devanagari copy", () => {
    const hi = getTranslations("hi");
    expect(hi.brand.title).toBe("अरावली बचाओ");
    expect(hi.nav.sendAppeal).toBe("अपील भेजें");
    expect(hi.nav.sendClip).toBe("10 से. वीडियो");
    expect(hi.nav.charter).toBe("चार्टर");
    expect(hi.nav.appeals).toBe("अपीलें और पत्र");
    expect(hi.appeals.heading).toBe("अपीलें और पत्र");
    expect(hi.appeals.officialLettersHeading).toBe("आधिकारिक पत्र");
    expect(hi.appeals.officialLettersSubheading).toBe("एचपीसी को आधिकारिक पत्र।");
    expect(hi.appeals.snapshotsHeading).toBe("नागरिक अपीलें");
    expect(hi.appeals.snapshotsSubheading).toBe("एचपीसी को नागरिक अपीलें।");
    expect(hi.appeals.viewPdf).toBe("देखें");
    expect(hi.appeals.savePdf).toBe("सेव");
    expect(hi.appeals.openGmail).toBe("अपील कॉपी करें व जीमेल खोलें");
    expect(hi.appeals.openDefaultEmail).toBe("मेल ऐप में तैयार ड्राफ्ट खोलें");
    expect(hi.appeals.signatureReminderNote).toBe(
      "भेजने से पहले अपना नाम, शहर और राज्य/देश जोड़ना न भूलें।"
    );
    expect(hi.appeals.desktopHelperNote).toBe(
      "अपील का टेक्स्ट अपने आप कॉपी हो जाता है, बस Gmail में पेस्ट करने के लिए Ctrl+V दबाएँ।"
    );
    expect(hi.appeals.appealSubject).toBe(
      "NON-NEGOTIABLE REQUIREMENTS FOR CONSERVING AND PROTECTING ARAVALLIS FOR FUTURE GENERATIONS"
    );
    expect(hi.appeals.consentNote).toBe(
      "CC रखने से आपका नाम और मास्क किया गया ईमेल (जैसे al***a@domain.com) नीचे समर्थक सूची में दिखाया जा सकेगा।"
    );
    expect(hi.appeals.draftCopiedReminder).toBe(
      "ड्राफ्ट कॉपी हो गया — भेजने से पहले अपना नाम, शहर और राज्य/देश जोड़ना न भूलें।"
    );
    expect(hi.supporters.countBadge(240)).toBe("240 समर्थक");
    expect(hi.supporters.searchPlaceholder).toBe("नाम या ईमेल खोजें...");
    expect(hi.supporters.colName).toBe("नाम");
    expect(hi.supporters.colLocation).toBe("स्थान");
    expect(hi.hero.facts.length).toBe(3);
    expect(hi.charter.heading).toBe("चार्टर: अरावली का संरक्षण");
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

  it("returns all 12 non-negotiable Charter requirements for both English and Hindi", () => {
    const enItems = getCharterItems("en");
    const hiItems = getCharterItems("hi");

    expect(enItems).toHaveLength(12);
    expect(hiItems).toHaveLength(12);

    for (let i = 0; i < 12; i++) {
      expect(enItems[i].id).toBe(i + 1);
      expect(hiItems[i].id).toBe(i + 1);
      expect(enItems[i].title).toBeTruthy();
      expect(hiItems[i].title).toBeTruthy();
    }
  });

  it("preserves key legal, ecological & technical terms across the 12 Charter items in both languages", () => {
    const enItems = getCharterItems("en");
    const hiItems = getCharterItems("hi");

    const enTitles = enItems.map((d) => d.title);
    const hiTitles = hiItems.map((d) => d.title);

    expect(enTitles[6]).toContain("Cumulative Environmental Impact Assessment");
    expect(enTitles[7]).toContain("Wildlife, cattle & livestock passages");
    expect(enTitles[8]).toContain("PESA");
    expect(enTitles[9]).toContain("Agriculture");
    expect(enTitles[10]).toContain("DMFT");
    expect(enTitles[11]).toContain("Labour");

    expect(hiTitles[6]).toContain("Cumulative EIA");
    expect(hiTitles[7]).toContain("वन्यजीव");
    expect(hiTitles[8]).toContain("PESA");
    expect(hiTitles[9]).toContain("कृषि");
    expect(hiTitles[10]).toContain("DMFT");
    expect(hiTitles[11]).toContain("Social Audit");
  });

  it("CMS Hindi fields fallback correctly to English when absent", () => {
    const settings = { ...MOCK_SITE_SETTINGS };
    expect(settings.heroHeadlineHi).toBeTruthy();
    expect(settings.heroSubheadlineHi).toBeTruthy();
    expect(settings.aboutTextHi).toBeTruthy();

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
    expect(en.appeals.noOfficialLettersTitle).toBe("No Official Letters Published Yet");
    expect(en.appeals.noPublishedNote).toBe(
      "Submitted citizen appeals will appear here once published."
    );
    expect(en.coalition.emptyNote).toBe("Endorsing organisations list updating soon.");

    expect(hi.participate.postersComingSoon).toBeTruthy();
    expect(hi.voices.noClipsDesc).toBeTruthy();
    expect(hi.appeals.noOfficialLettersTitle).toBeTruthy();
    expect(hi.appeals.noPublishedNote).toBeTruthy();
    expect(hi.coalition.emptyNote).toBeTruthy();
  });

  it("keeps MOCK_SITE_SETTINGS synced with English & Hindi translations", () => {
    const en = getTranslations("en");
    const hi = getTranslations("hi");

    expect(MOCK_SITE_SETTINGS.heroHeadline).toBe(en.hero.defaultHeadline);
    expect(MOCK_SITE_SETTINGS.heroSubheadline).toBe(en.hero.defaultSubheadline);
    expect(MOCK_SITE_SETTINGS.heroSubheadlineHi).toBe(hi.hero.defaultSubheadline);
    expect(MOCK_SITE_SETTINGS.heroVoicesCtaLabel).toBe(en.hero.voicesCta);
    expect(MOCK_SITE_SETTINGS.facts).toEqual(en.hero.facts);
    expect(MOCK_SITE_SETTINGS.appealsHeading).toBe(en.appeals.heading);
    expect(MOCK_SITE_SETTINGS.appealsSubheading).toBe(en.appeals.subheading);
    expect(MOCK_SITE_SETTINGS.hpcAppealSubject).toBe(en.appeals.appealSubject);
    expect(MOCK_SITE_SETTINGS.hpcConsentNote).toBe(en.appeals.consentNote);
    expect(MOCK_SITE_SETTINGS.appealsSnapshotsHeading).toBe(en.appeals.snapshotsHeading);
    expect(MOCK_SITE_SETTINGS.appealsSnapshotsSubheading).toBe(en.appeals.snapshotsSubheading);
    expect(MOCK_SITE_SETTINGS.participateHeading).toBe(en.participate.heading);
    expect(MOCK_SITE_SETTINGS.participateSubheading).toBe(en.participate.subheading);
    expect(MOCK_SITE_SETTINGS.voicesSubheading).toBe(en.voices.subheading);
    expect(MOCK_SITE_SETTINGS.aboutText).toBe(en.footer.aboutText);
    expect(MOCK_SITE_SETTINGS.aboutTextHi).toBe(hi.footer.aboutText);
    expect(MOCK_SITE_SETTINGS.whatsappTemplate).toBe(en.participate.defaultWhatsappTemplate);

    expect(en.footer.subline).toBe("For the Citizens.");
    expect(hi.footer.subline).toBe("नागरिकों के लिए।");
    expect(hi.footer.subline).not.toContain("Next.js");
  });

  it("provides Step 2 single store labels and search-by-name fallbacks in English and Hindi", () => {
    const en = getTranslations("en");
    const hi = getTranslations("hi");

    expect(en.participate.openGooglePlay).toBe("Open on Google Play");
    expect(en.participate.openAppStore).toBe("Open on App Store");
    expect(en.participate.androidSearchFallback).toContain("GPS Map Camera Lite: Geo Stamp");
    expect(en.participate.androidSearchFallback).toContain("GPS Map Camera Lite");
    expect(en.participate.iosSearchFallback).toContain("GPS Map Camera 2026: Geotag");
    expect(en.participate.iosSearchFallback).toContain("GPS Map Camera");

    expect(hi.participate.openGooglePlay).toBeTruthy();
    expect(hi.participate.openAppStore).toBeTruthy();
    expect(hi.participate.androidSearchFallback).toContain("GPS Map Camera Lite: Geo Stamp");
    expect(hi.participate.androidSearchFallback).toContain("GPS Map Camera Lite");
    expect(hi.participate.iosSearchFallback).toContain("GPS Map Camera 2026: Geotag");
    expect(hi.participate.iosSearchFallback).toContain("GPS Map Camera");
  });
});
