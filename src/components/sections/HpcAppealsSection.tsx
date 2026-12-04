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
import { CitizenAppealItem, OfficialLetterItem, SiteSettings } from "@/lib/cms/types";
import { buildAppealUrls } from "@/lib/cms/validators";
import { trackCampaignEvent } from "@/lib/analytics";
import { OfficialLetterCard } from "../appeals/OfficialLetterCard";
import { AppealSnapshotCard } from "../appeals/AppealSnapshotCard";
import { AppealLightboxModal } from "../appeals/AppealLightboxModal";
import { Toast } from "../ui/Toast";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { getTranslations } from "@/lib/i18n/translations";

interface HpcAppealsSectionProps {
  settings: SiteSettings;
  officialLetters?: OfficialLetterItem[];
  allAppeals: CitizenAppealItem[];
  featuredAppeals?: CitizenAppealItem[];
  appeals?: CitizenAppealItem[];
}

export function HpcAppealsSection({
  settings,
  officialLetters = [],
  allAppeals,
  featuredAppeals,
  appeals,
}: HpcAppealsSectionProps) {
  // Use unified appeals list (or fallback to appeals / allAppeals / featuredAppeals)
  const appealsList = useMemo(() => {
    if (appeals && appeals.length > 0) return appeals;
    if (allAppeals && allAppeals.length > 0) return allAppeals;
    return featuredAppeals || [];
  }, [appeals, allAppeals, featuredAppeals]);

  // UI States
  const [draftPreviewOpen, setDraftPreviewOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [gmailBannerVisible, setGmailBannerVisible] = useState(false);
  const [visibleCount, setVisibleCount] = useState<number>(8);
  const [previewState, setPreviewState] = useState<{
    source: "letters" | "appeals";
    index: number;
  } | null>(null);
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
        "Send your email to the High-Powered Committee and keep us in CC so your appeal joins the public record."
        ? t.appeals.subheading
        : rawAppealsSubheading);

  const rawSnapshotsHeading = settings.appealsSnapshotsHeading?.trim();
  const citizenAppealsHeading = isHindi
    ? t.appeals.snapshotsHeading
    : (!rawSnapshotsHeading || rawSnapshotsHeading === "Published Appeal Snapshots"
        ? t.appeals.snapshotsHeading
        : rawSnapshotsHeading);

  const rawSnapshotsSubheading = settings.appealsSnapshotsSubheading?.trim();
  const citizenAppealsSubheading = isHindi
    ? t.appeals.snapshotsSubheading
    : (!rawSnapshotsSubheading ||
      rawSnapshotsSubheading === "Select any letter to inspect & zoom." ||
      rawSnapshotsSubheading ===
        "Redacted citizen submissions to the HPC. View PDF, save a copy, or inspect snapshot." ||
      rawSnapshotsSubheading ===
        "Citizen submissions to the HPC. View PDF, save a copy, or preview cover."
        ? t.appeals.snapshotsSubheading
        : rawSnapshotsSubheading);

  const draftBody =
    settings.hpcAppealDraftBody == null || settings.hpcAppealDraftBody === "null"
      ? ""
      : settings.hpcAppealDraftBody;

  const { gmailUrl, mailtoUrl } = useMemo(
    () =>
      buildAppealUrls({
        toEmail: settings.hpcToEmail,
        ccEmail: settings.hpcCcEmail,
        subject: settings.hpcAppealSubject,
        body: draftBody,
      }),
    [
      settings.hpcToEmail,
      settings.hpcCcEmail,
      settings.hpcAppealSubject,
      draftBody,
    ]
  );

  const visibleAppeals = appealsList.slice(0, visibleCount);
  const hasMore = visibleCount < appealsList.length;
  const remainingCount = appealsList.length - visibleAppeals.length;

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + 8);
  };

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
  };

  return (
    <section id="appeals" className="w-full bg-[#F4F1EA] border-b border-[#E2DDD3] overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-14 space-y-8 sm:space-y-10">
        {/* Section Header */}
        <div className="space-y-2 border-b border-[#E2DDD3] pb-5">
          <h2 className="font-display font-semibold tracking-tight text-[#181E1A] text-3xl sm:text-4xl lg:text-[46px] leading-tight">
            {heading}
          </h2>
          <p className="text-sm text-[#181E1A]/75 max-w-2xl pt-1">
            {subheading}
          </p>
        </div>

        {/* Action Box */}
        <div className="bg-[#FFFFFF] border border-[#E2DDD3] rounded-xl shadow-xs overflow-hidden">
          {/* Top Row: Email Strip (TO and CC) */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E2DDD3] border-b border-[#E2DDD3]">
            {/* Left Cell: TO HPC */}
            <div className="p-4 sm:p-6 flex items-center justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <div className="font-label text-[10px] font-semibold text-[#181E1A]/65">
                  {t.appeals.toHpcLabel}
                </div>
                <div className="font-bold text-[#181E1A] tracking-tight break-all text-base sm:text-lg lg:text-xl">
                  {settings.hpcToEmail}
                </div>
              </div>
              <button
                onClick={() =>
                  copyToClipboard(
                    settings.hpcToEmail,
                    "to",
                    t.appeals.toCopiedToast(settings.hpcToEmail)
                  )
                }
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 border border-[#E2DDD3] bg-[#F4F1EA] hover:bg-[#181E1A] hover:text-[#F4F1EA] text-[#181E1A] font-label text-[10.5px] font-medium transition-colors rounded-lg cursor-pointer"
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

            {/* Right Cell: CC Save Aravalli */}
            <div className="p-4 sm:p-6 flex items-center justify-between gap-3 bg-[#F4F1EA]/45">
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-label text-[10px] font-semibold text-[#181E1A]/65">
                    {t.appeals.ccAravalliLabel}
                  </span>
                  <span className="px-2 py-0.5 bg-[#1C4532] text-[#F4F1EA] font-label text-[9px] font-semibold rounded-md">
                    {t.appeals.keepInCc}
                  </span>
                </div>
                <div className="font-bold text-[#181E1A] tracking-tight break-all text-base sm:text-lg lg:text-xl">
                  {settings.hpcCcEmail}
                </div>
              </div>
              <button
                onClick={() =>
                  copyToClipboard(
                    settings.hpcCcEmail,
                    "cc",
                    t.appeals.ccCopiedToast(settings.hpcCcEmail)
                  )
                }
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 border border-[#E2DDD3] bg-[#FFFFFF] hover:bg-[#181E1A] hover:text-[#F4F1EA] text-[#181E1A] font-label text-[10.5px] font-medium transition-colors rounded-lg cursor-pointer"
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

          {/* Middle Row: Split Desktop Gmail / Mobile Mailto + Standalone Copy Fallback */}
          <div className="p-4 sm:p-6 space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Desktop Primary: Copy Appeal & Open Gmail */}
              <button
                type="button"
                onClick={handleDesktopGmailClick}
                className="hidden md:inline-flex w-full py-4 px-5 bg-[#C2411D] hover:bg-[#A63515] text-[#F4F1EA] font-medium text-xs sm:text-[13px] items-center justify-center gap-2.5 transition-colors rounded-lg shadow-xs cursor-pointer"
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
                className="inline-flex md:hidden w-full py-4 px-5 bg-[#C2411D] hover:bg-[#A63515] text-[#F4F1EA] font-medium text-xs sm:text-[13px] items-center justify-center gap-2.5 transition-colors rounded-lg shadow-xs cursor-pointer"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{t.appeals.openDefaultEmail}</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-90" />
              </a>

              {/* Secondary Standalone Copy Fallback (All Devices) */}
              <button
                type="button"
                onClick={() => {
                  trackCampaignEvent("appeal_draft_copied", {
                    location: "copy_draft_button",
                  });
                  copyToClipboard(
                    draftBody,
                    "draft",
                    t.appeals.draftCopiedToast,
                    3000
                  );
                }}
                className={`inline-flex w-full py-4 px-5 border font-medium text-xs sm:text-[13px] items-center justify-center gap-2.5 transition-colors rounded-lg shadow-xs cursor-pointer ${
                  copiedKey === "draft"
                    ? "border-[#1C4532] bg-[#1C4532]/10 text-[#1C4532]"
                    : "border-[#181E1A]/20 bg-[#F4F1EA] hover:border-[#181E1A] hover:bg-[#181E1A] hover:text-[#F4F1EA] text-[#181E1A]"
                }`}
              >
                {copiedKey === "draft" ? (
                  <>
                    <Check className="w-4 h-4 shrink-0 text-[#1C4532]" />
                    <span>{t.appeals.copiedToClipboard}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" />
                    <span>{t.appeals.copyFullDraft}</span>
                  </>
                )}
              </button>
            </div>

            {/* Inline Confirmation Banner (Desktop Gmail Paste Guidance) */}
            {gmailBannerVisible && (
              <div
                role="status"
                aria-live="polite"
                className="hidden md:flex items-start justify-between gap-3 rounded-lg border border-[#1C4532]/30 bg-[#1C4532]/10 px-4 py-3 text-xs sm:text-[13px] text-[#181E1A]"
              >
                <div className="flex items-start gap-2.5">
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

            <div className="space-y-1.5 text-xs sm:text-[13px] text-[#181E1A]/80 leading-relaxed">
              <p className="hidden md:block italic text-[#181E1A]/75">
                {t.appeals.desktopHelperNote}
              </p>
              <p className="md:hidden">{t.appeals.prefillDesc}</p>
              <p className="hidden md:block text-[11.5px] sm:text-xs text-[#181E1A]/65">
                <span className="font-medium text-[#181E1A]">{t.appeals.senderNoteTitle}</span>{" "}
                {t.appeals.senderNoteDesc}
              </p>
            </div>
          </div>

          {/* Bottom Row: Collapsed-by-Default Draft Drawer */}
          <div className="border-t border-[#E2DDD3] bg-[#EAE5DA]/55">
            <div className="px-4 sm:px-6 py-3 flex items-center justify-between gap-3 flex-wrap">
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
              <div className="px-4 sm:px-6 pb-5 pt-1">
                <div className="border border-[#E2DDD3] bg-[#FFFFFF] p-4 space-y-2.5 rounded-lg shadow-xs">
                  <div className="text-xs font-semibold text-[#181E1A] border-b border-[#E2DDD3] pb-2">
                    Subject: {settings.hpcAppealSubject}
                  </div>
                  <pre className="whitespace-pre-wrap font-body text-xs sm:text-[13px] text-[#181E1A]/85 leading-relaxed">
                    {draftBody}
                  </pre>
                </div>
              </div>
            )}
          </div>

          {/* Consent line */}
          <div className="px-4 sm:px-6 py-3 border-t border-[#E2DDD3] bg-[#F4F1EA]/70 text-[11.5px] text-[#181E1A]/70 leading-relaxed">
            {isHindi ? t.appeals.consentNote : (settings.hpcConsentNote?.trim() || t.appeals.consentNote)}
          </div>
        </div>

        {/* Subsection 1: Official Letters (Matches Sample Posters Grid & Proportions) */}
        <div
          id="official-letters"
          className="pb-10 border-b border-[#E2DDD3] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2"
        >
          <div className="lg:col-span-4 space-y-2 lg:pr-4">
            <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-[#181E1A]">
              {t.appeals.officialLettersHeading}
            </h3>
            <p className="text-xs sm:text-[13px] text-[#181E1A]/65 leading-relaxed">
              {t.appeals.officialLettersSubheading}
            </p>
            {officialLetters.length > 0 && (
              <div className="text-xs font-medium text-[#181E1A]/65 pt-1">
                {t.appeals.officialLettersCount(officialLetters.length)}
              </div>
            )}
          </div>

          <div className="lg:col-span-8">
            {officialLetters.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {officialLetters.map((letter, idx) => (
                  <OfficialLetterCard
                    key={letter.id}
                    letter={letter}
                    onPreview={() => setPreviewState({ source: "letters", index: idx })}
                    onDownloadNotice={(title) =>
                      setToastMessage(t.modals.downloadNotice("PDF", title))
                    }
                  />
                ))}
              </div>
            ) : (
              <div className="border border-dashed border-[#E2DDD3] bg-[#EAE5DA]/45 rounded-xl px-5 py-6 text-center">
                <p className="text-xs text-[#181E1A]/65 font-medium">
                  {t.appeals.noOfficialLettersTitle}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Subsection 2: Citizen Appeals (Matches Sample Posters Grid & Proportions) */}
        <div
          id="citizen-appeals"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2"
        >
          <div className="lg:col-span-4 space-y-2 lg:pr-4">
            <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-[#181E1A]">
              {citizenAppealsHeading}
            </h3>
            <p className="text-xs sm:text-[13px] text-[#181E1A]/65 leading-relaxed">
              {citizenAppealsSubheading}
            </p>
            {appealsList.length > 0 && (
              <div className="text-xs font-medium text-[#181E1A]/65 pt-1">
                {t.appeals.showingCount(visibleAppeals.length, appealsList.length)}
              </div>
            )}
          </div>

          <div className="lg:col-span-8 space-y-6">
            {appealsList.length > 0 ? (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {visibleAppeals.map((appeal, idx) => (
                    <AppealSnapshotCard
                      key={appeal.id}
                      appeal={appeal}
                      onClick={() => setPreviewState({ source: "appeals", index: idx })}
                      onDownloadNotice={(title) =>
                        setToastMessage(t.modals.downloadNotice("PDF", title))
                      }
                    />
                  ))}
                </div>

                {/* "Show More" Button */}
                {hasMore && (
                  <div className="pt-2 flex justify-center">
                    <button
                      onClick={handleShowMore}
                      className="px-8 py-3 border border-[#E2DDD3] bg-white hover:bg-[#181E1A] hover:text-[#F4F1EA] text-[#181E1A] text-xs font-medium transition-colors rounded-lg shadow-xs cursor-pointer"
                    >
                      {t.appeals.showMore(remainingCount)}
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="border border-dashed border-[#E2DDD3] bg-[#EAE5DA]/45 rounded-xl px-5 py-6 text-center">
                <p className="text-xs text-[#181E1A]/65 font-medium">
                  {t.appeals.noPublishedNote}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Document / Cover Preview Modal */}
      <AppealLightboxModal
        items={previewState?.source === "letters" ? officialLetters : appealsList}
        activeIndex={previewState ? previewState.index : null}
        category={
          previewState?.source === "letters" ? "official_letter" : "citizen_appeal"
        }
        onChangeIndex={(idx) =>
          setPreviewState((curr) => (curr ? { ...curr, index: idx } : null))
        }
        onClose={() => setPreviewState(null)}
        onDownloadNotice={(title) =>
          setToastMessage(t.modals.downloadNotice("PDF", title))
        }
      />

      {/* Toast Notification */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </section>
  );
}
