"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Mail,
} from "lucide-react";
import { CitizenAppealItem, SiteSettings } from "@/lib/cms/types";
import { buildAppealUrls } from "@/lib/cms/validators";
import { AppealSnapshotCard } from "../appeals/AppealSnapshotCard";
import { AppealLightboxModal } from "../appeals/AppealLightboxModal";
import { Toast } from "../ui/Toast";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { getTranslations } from "@/lib/i18n/translations";

interface HpcAppealsSectionProps {
  settings: SiteSettings;
  allAppeals: CitizenAppealItem[];
  featuredAppeals?: CitizenAppealItem[];
  appeals?: CitizenAppealItem[];
}

export function HpcAppealsSection({
  settings,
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
  const [visibleCount, setVisibleCount] = useState<number>(10);
  const [activeAppealIndex, setActiveAppealIndex] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const { language, isHindi } = useLanguage();
  const t = getTranslations(language);

  const heading = isHindi ? t.appeals.heading : (settings.appealsHeading || t.appeals.heading);
  const subheading = isHindi ? t.appeals.subheading : (settings.appealsSubheading || t.appeals.subheading);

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
    setVisibleCount((prev) => prev + 10);
  };

  const copyToClipboard = (text: string, key: string, toast: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    setToastMessage(toast);
    setTimeout(() => {
      setCopiedKey((curr) => (curr === key ? null : curr));
    }, 2000);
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

          {/* Middle Row: Dual One-Tap Pre-Filled Launchers */}
          <div className="p-4 sm:p-6 space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  setToastMessage(t.appeals.gmailToast(settings.hpcToEmail, settings.hpcCcEmail))
                }
                className="w-full py-4 px-5 bg-[#C2411D] hover:bg-[#A63515] text-[#F4F1EA] font-medium text-xs sm:text-[13px] inline-flex items-center justify-center gap-2.5 transition-colors rounded-lg shadow-xs cursor-pointer"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{t.appeals.openGmail}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>

              <a
                href={mailtoUrl}
                onClick={() =>
                  setToastMessage(t.appeals.emailToast(settings.hpcToEmail, settings.hpcCcEmail))
                }
                className="w-full py-4 px-5 bg-[#181E1A] hover:bg-[#2A2B28] text-[#F4F1EA] font-medium text-xs sm:text-[13px] inline-flex items-center justify-center gap-2.5 transition-colors rounded-lg shadow-xs cursor-pointer"
              >
                <ArrowUpRight className="w-4 h-4 shrink-0" />
                <span>{t.appeals.openDefaultEmail}</span>
              </a>
            </div>

            <div className="space-y-1.5 text-xs sm:text-[13px] text-[#181E1A]/80 leading-relaxed">
              <p>{t.appeals.prefillDesc}</p>
              <p className="text-[11.5px] sm:text-xs text-[#181E1A]/65">
                <span className="font-medium text-[#181E1A]">{t.appeals.senderNoteTitle}</span>{" "}
                {t.appeals.senderNoteDesc}
              </p>
            </div>
          </div>

          {/* Bottom Row: Collapsed-by-Default Draft Drawer */}
          <div className="border-t border-[#E2DDD3] bg-[#EAE5DA]/55">
            <div className="px-4 sm:px-6 py-3 flex items-center justify-between gap-3 flex-wrap">
              <button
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

              <button
                onClick={() =>
                  copyToClipboard(
                    draftBody
                      ? `Subject: ${settings.hpcAppealSubject}\n\n${draftBody}`
                      : `Subject: ${settings.hpcAppealSubject}`,
                    "draft",
                    t.appeals.draftCopiedToast
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E2DDD3] bg-[#FFFFFF] hover:border-[#181E1A] hover:bg-[#181E1A] hover:text-[#F4F1EA] text-[#181E1A] text-xs font-medium transition-colors rounded-lg cursor-pointer"
              >
                {copiedKey === "draft" ? (
                  <>
                    <Check className="w-3 h-3 text-[#1C4532]" />
                    <span>{t.appeals.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>{t.appeals.copyFullDraft}</span>
                  </>
                )}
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
            {isHindi ? t.appeals.consentNote : (settings.hpcConsentNote || t.appeals.consentNote)}
          </div>
        </div>

        {/* Unified Published Appeal Snapshots Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#E2DDD3] pb-2.5">
            <div>
              <h3 className="text-xs font-semibold text-[#181E1A]">
                {isHindi ? t.appeals.snapshotsHeading : (settings.appealsSnapshotsHeading || t.appeals.snapshotsHeading)}
              </h3>
              <p className="text-xs text-[#181E1A]/65 mt-0.5">
                {isHindi ? t.appeals.snapshotsSubheading : (settings.appealsSnapshotsSubheading || t.appeals.snapshotsSubheading)} {t.appeals.showingCount(visibleAppeals.length, appealsList.length)}
              </p>
            </div>
          </div>

          {visibleAppeals.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {visibleAppeals.map((appeal, idx) => (
                <AppealSnapshotCard
                  key={appeal.id}
                  appeal={appeal}
                  compact={false}
                  onClick={() => setActiveAppealIndex(idx)}
                />
              ))}
            </div>
          ) : (
            <div className="py-12 text-center border border-dashed border-[#E2DDD3] rounded-lg p-6 space-y-1">
              <p className="font-semibold text-sm text-[#181E1A]">{t.appeals.noSnapshotsTitle}</p>
              <p className="text-xs text-[#181E1A]/60">{t.appeals.noSnapshotsDesc}</p>
            </div>
          )}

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
        </div>
      </div>

      {/* Appeal Lightbox Modal */}
      <AppealLightboxModal
        appeals={appealsList}
        activeIndex={activeAppealIndex}
        onChangeIndex={(idx) => setActiveAppealIndex(idx)}
        onClose={() => setActiveAppealIndex(null)}
      />

      {/* Toast Notification */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </section>
  );
}
