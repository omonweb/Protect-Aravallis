"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Mail,
  X,
} from "lucide-react";
import {
  OfficialLetterItem,
  SiteSettings,
  SupporterDirectoryData,
} from "@/lib/cms/types";
import { buildAppealUrls } from "@/lib/cms/validators";
import { trackCampaignEvent } from "@/lib/analytics";
import { OfficialLetterCard } from "../appeals/OfficialLetterCard";
import { AppealLightboxModal } from "../appeals/AppealLightboxModal";
import { SupporterDirectorySection } from "./SupporterDirectorySection";
import { Toast } from "../ui/Toast";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { getTranslations } from "@/lib/i18n/translations";

interface HpcAppealsSectionProps {
  settings: SiteSettings;
  officialLetters?: OfficialLetterItem[];
  supporterDirectory: SupporterDirectoryData;
}

export function HpcAppealsSection({
  settings,
  officialLetters = [],
  supporterDirectory,
}: HpcAppealsSectionProps) {
  // UI States
  const [draftPreviewOpen, setDraftPreviewOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [gmailBannerVisible, setGmailBannerVisible] = useState(false);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const { language, isHindi } = useLanguage();
  const t = getTranslations(language);

  const rawAppealsHeading = settings.appealsHeading?.trim();
  const heading = isHindi
    ? t.appeals.heading
    : (!rawAppealsHeading || rawAppealsHeading === "Citizen's Appeal to the HPC"
        ? t.appeals.heading
        : rawAppealsHeading);

  const rawAppealsSubheading = settings.appealsSubheading?.trim();
  const subheading = isHindi
    ? t.appeals.subheading
    : (!rawAppealsSubheading ||
      rawAppealsSubheading ===
        "Send your email to the High-Powered Committee and keep us in CC so your appeal joins the public record." ||
      rawAppealsSubheading ===
        "Send your appeal to the SC-appointed High-Powered Committee (HPC), or read and download published official letters and citizen appeals." ||
      rawAppealsSubheading ===
        "Send your appeal to the SC-appointed High-Powered Committee (HPC), or read and download published official letters."
        ? t.appeals.subheading
        : rawAppealsSubheading);

  const rawConsentNote = settings.hpcConsentNote?.trim();
  const consentNote = isHindi
    ? t.appeals.consentNote
    : (!rawConsentNote ||
      rawConsentNote.toLowerCase().includes("redacted") ||
      rawConsentNote.includes("City/State")
        ? t.appeals.consentNote
        : rawConsentNote);

  const rawAppealSubject = settings.hpcAppealSubject?.trim();
  const appealSubject =
    !rawAppealSubject ||
    rawAppealSubject.toLowerCase().startsWith("citizen representation:")
      ? t.appeals.appealSubject
      : rawAppealSubject;

  const draftBody =
    settings.hpcAppealDraftBody == null || settings.hpcAppealDraftBody === "null"
      ? ""
      : settings.hpcAppealDraftBody;

  const { gmailUrl, mailtoUrl } = useMemo(
    () =>
      buildAppealUrls({
        toEmail: settings.hpcToEmail,
        ccEmail: settings.hpcCcEmail,
        subject: appealSubject,
        body: draftBody,
      }),
    [
      settings.hpcToEmail,
      settings.hpcCcEmail,
      appealSubject,
      draftBody,
    ]
  );

  const copyToClipboard = (
    text: string,
    key: string,
    toast: string,
    durationMs = 2000
  ) => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    setCopiedKey(key);
    setToastMessage(toast);
    copyTimerRef.current = setTimeout(() => {
      setCopiedKey((curr) => (curr === key ? null : curr));
    }, durationMs);
  };

  const handleDesktopGmailClick = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(draftBody).catch(() => {});
    }
    trackCampaignEvent("appeal_draft_copied", { location: "gmail_cta" });
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setGmailBannerVisible(true);
    setToastMessage(t.appeals.draftCopiedReminder);
  };

  return (
    <section id="appeals" className="w-full bg-[#F4F1EA] border-b border-[#E2DDD3] overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-14 space-y-8 sm:space-y-10">
        {/* Compact 2-Column Appeals Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Heading, Subtitle & 3 Crisp One-Liners */}
          <div className="lg:col-span-4 space-y-4">
            <div className="space-y-2">
              <h2 className="font-display font-semibold tracking-tight text-[#181E1A] text-3xl sm:text-4xl lg:text-[42px] leading-tight">
                {heading}
              </h2>
              <p className="text-sm text-[#181E1A]/75 leading-relaxed">
                {subheading}
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#E2DDD3] text-xs sm:text-[13px] leading-relaxed">
              <p className="hidden md:block text-[#181E1A]/75">
                {t.appeals.desktopHelperNote}
              </p>
              <p className="text-[#181E1A]/70">
                {consentNote}
              </p>
            </div>
          </div>

          {/* Right Column: Compact Send Appeal Card */}
          <div className="lg:col-span-8">
            <div className="bg-white border border-stone-200/80 rounded-xl shadow-xs overflow-hidden">
              {/* Stacked TO & CC Rows */}
              <div className="divide-y divide-stone-200/70 border-b border-stone-200/70">
                {/* Row 1: TO HPC */}
                <div className="px-4 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="font-label text-[10px] font-semibold text-[#181E1A]/65">
                      {t.appeals.toHpcLabel}
                    </div>
                    <div className="text-sm font-semibold text-[#181E1A] whitespace-nowrap overflow-x-auto no-scrollbar">
                      {settings.hpcToEmail}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      copyToClipboard(
                        settings.hpcToEmail,
                        "to",
                        t.appeals.toCopiedToast(settings.hpcToEmail)
                      )
                    }
                    className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-stone-200 bg-stone-50 hover:bg-[#181E1A] hover:text-[#F4F1EA] hover:border-[#181E1A] text-[#181E1A] font-label text-[10.5px] font-medium transition-colors rounded-lg cursor-pointer"
                  >
                    {copiedKey === "to" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1C4532]" />
                        <span>{t.appeals.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.appeals.copy}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Row 2: CC Save Aravalli */}
                <div className="px-4 py-3 flex items-center justify-between gap-3 bg-stone-50/50">
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-label text-[10px] font-semibold text-[#181E1A]/65">
                        {t.appeals.ccAravalliLabel}
                      </span>
                      <span className="px-2 py-0.5 bg-[#1C4532] text-[#F4F1EA] font-label text-[9px] font-semibold rounded-md">
                        {t.appeals.keepInCc}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-[#181E1A] whitespace-nowrap overflow-x-auto no-scrollbar">
                      {settings.hpcCcEmail}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      copyToClipboard(
                        settings.hpcCcEmail,
                        "cc",
                        t.appeals.ccCopiedToast(settings.hpcCcEmail)
                      )
                    }
                    className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-stone-200 bg-white hover:bg-[#181E1A] hover:text-[#F4F1EA] hover:border-[#181E1A] text-[#181E1A] font-label text-[10.5px] font-medium transition-colors rounded-lg cursor-pointer"
                  >
                    {copiedKey === "cc" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1C4532]" />
                        <span>{t.appeals.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.appeals.copy}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Compact CTA Row */}
              <div className="p-4 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Desktop Primary: Copy Appeal & Open Gmail */}
                  <button
                    type="button"
                    onClick={handleDesktopGmailClick}
                    className="hidden md:inline-flex w-full py-3 px-4 bg-[#C2411D] hover:bg-[#A63515] text-[#F4F1EA] font-medium text-xs sm:text-[13px] items-center justify-center gap-2 transition-colors rounded-lg shadow-xs cursor-pointer"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>{t.appeals.openGmail}</span>
                    <Copy className="w-3.5 h-3.5 shrink-0 opacity-90" />
                  </button>

                  {/* Mobile & Tablet Primary: Open Pre-Filled in Mail App */}
                  <a
                    href={mailtoUrl}
                    onClick={() => {
                      trackCampaignEvent("appeal_draft_copied", {
                        location: "mailto_cta",
                      });
                      setToastMessage(
                        t.appeals.emailToast(settings.hpcToEmail, settings.hpcCcEmail)
                      );
                    }}
                    className="inline-flex md:hidden w-full py-3 px-4 bg-[#C2411D] hover:bg-[#A63515] text-[#F4F1EA] font-medium text-xs sm:text-[13px] items-center justify-center gap-2 transition-colors rounded-lg shadow-xs cursor-pointer"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>{t.appeals.openDefaultEmail}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-90" />
                  </a>

                  {/* Lower-Emphasis Secondary: Copy Full Appeal Text */}
                  <button
                    type="button"
                    onClick={() => {
                      trackCampaignEvent("appeal_draft_copied", {
                        location: "copy_draft_button",
                      });
                      copyToClipboard(
                        draftBody,
                        "draft",
                        t.appeals.draftCopiedReminder,
                        4000
                      );
                    }}
                    className={`inline-flex w-full py-3 px-4 border font-medium text-xs sm:text-[13px] items-center justify-center gap-2 transition-colors rounded-lg cursor-pointer ${
                      copiedKey === "draft"
                        ? "border-[#1C4532] bg-[#1C4532]/10 text-[#1C4532]"
                        : "border-stone-300 bg-white hover:bg-stone-100 text-[#181E1A]"
                    }`}
                  >
                    {copiedKey === "draft" ? (
                      <>
                        <Check className="w-4 h-4 shrink-0 text-[#1C4532]" />
                        <span>{t.appeals.copiedToClipboard}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 shrink-0 text-[#181E1A]/70" />
                        <span>{t.appeals.copyFullDraft}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Signature Reminder at Point of Action */}
                <p className="text-sm font-medium text-[#C2411D] leading-relaxed">
                  {t.appeals.signatureReminderNote}
                </p>

                {/* Inline Confirmation Banner (Desktop Gmail Paste Guidance) */}
                {gmailBannerVisible && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="hidden md:flex items-start justify-between gap-3 rounded-lg border border-[#1C4532]/30 bg-[#1C4532]/10 px-3.5 py-2.5 text-xs text-[#181E1A]"
                  >
                    <div className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#1C4532] shrink-0 mt-0.5" />
                      <p className="font-medium leading-relaxed">
                        {t.appeals.gmailCopiedBanner}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setGmailBannerVisible(false)}
                      aria-label="Dismiss clipboard instructions"
                      className="text-[#181E1A]/60 hover:text-[#181E1A] p-0.5 rounded transition-colors cursor-pointer shrink-0"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Collapsible Preview Draft Letter Accordion */}
              <div className="border-t border-stone-200/70 bg-stone-50/60">
                <div className="px-4 py-3 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setDraftPreviewOpen((open) => !open)}
                    aria-expanded={draftPreviewOpen}
                    className="inline-flex items-center gap-2 font-medium text-xs text-[#181E1A] hover:text-[#C2411D] transition-colors focus:outline-none cursor-pointer"
                  >
                    {draftPreviewOpen ? (
                      <ChevronUp className="w-4 h-4 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 shrink-0" />
                    )}
                    <span>{draftPreviewOpen ? t.appeals.hideDraft : t.appeals.previewDraft}</span>
                  </button>
                </div>

                {draftPreviewOpen && (
                  <div className="px-4 pb-4 pt-1">
                    <div className="border border-stone-200/80 bg-white p-4 space-y-2.5 rounded-lg shadow-xs">
                      <div className="text-xs font-semibold text-[#181E1A] border-b border-stone-200/70 pb-2">
                        {t.appeals.subjectLabel} {appealSubject}
                      </div>
                      <pre className="whitespace-pre-wrap font-body text-xs sm:text-[13px] text-[#181E1A]/85 leading-relaxed">
                        {draftBody}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Official Letters Framed Box Container */}
        <div
          id="official-letters"
          className="bg-white border border-stone-200/80 rounded-xl shadow-xs overflow-hidden scroll-mt-24"
        >
          <div className="px-5 py-4 bg-stone-50/60 border-b border-stone-200/70 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5 min-w-0">
              <h3 className="font-display font-semibold text-xl sm:text-2xl tracking-tight text-[#181E1A]">
                {t.appeals.officialLettersHeading}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#181E1A]/65 leading-relaxed">
                {t.appeals.officialLettersSubheading}
              </p>
            </div>
            {officialLetters.length > 0 && (
              <span className="inline-flex items-center px-3 py-1 bg-white border border-stone-200/90 text-[#181E1A]/80 text-xs font-medium rounded-full tabular-nums">
                {t.appeals.officialLettersCount(officialLetters.length)}
              </span>
            )}
          </div>

          <div className="p-5">
            {officialLetters.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
                {officialLetters.map((letter, idx) => (
                  <OfficialLetterCard
                    key={letter.id}
                    letter={letter}
                    onPreview={() => setPreviewIndex(idx)}
                    onDownloadNotice={(title) =>
                      setToastMessage(t.modals.downloadNotice("PDF", title))
                    }
                  />
                ))}
              </div>
            ) : (
              <div className="border border-dashed border-stone-200 bg-stone-50/60 rounded-xl px-5 py-6 text-center">
                <p className="text-xs text-[#181E1A]/65 font-medium">
                  {t.appeals.noOfficialLettersTitle}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Subsection 2: Endorsees / Supporters Directory */}
        <SupporterDirectorySection directory={supporterDirectory} />
      </div>

      {/* Document / Cover Preview Modal */}
      <AppealLightboxModal
        items={officialLetters}
        activeIndex={previewIndex}
        category="official_letter"
        onChangeIndex={setPreviewIndex}
        onClose={() => setPreviewIndex(null)}
        onDownloadNotice={(title) =>
          setToastMessage(t.modals.downloadNotice("PDF", title))
        }
      />

      {/* Toast Notification */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </section>
  );
}
