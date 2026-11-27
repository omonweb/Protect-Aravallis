"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { CitizenAppealItem } from "@/lib/cms/types";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { getTranslations } from "@/lib/i18n/translations";

interface AppealLightboxModalProps {
  appeals: CitizenAppealItem[];
  activeIndex: number | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function AppealLightboxModal({
  appeals,
  activeIndex,
  onChangeIndex,
  onClose,
}: AppealLightboxModalProps) {
  const { language } = useLanguage();
  const t = getTranslations(language);

  const [zoomState, setZoomState] = useState<{ index: number | null; zoomed: boolean }>({
    index: activeIndex,
    zoomed: false,
  });
  const [errorForUrl, setErrorForUrl] = useState<string | null>(null);

  const appeal = activeIndex !== null ? appeals[activeIndex] : null;
  const zoomed = zoomState.index === activeIndex ? zoomState.zoomed : false;
  const imageUrl = appeal?.snapshotImageUrl?.trim() || "";
  const hasImage = Boolean(imageUrl && errorForUrl !== imageUrl);

  const toggleZoom = () => {
    setZoomState({ index: activeIndex, zoomed: !zoomed });
  };

  // Scroll lock
  useEffect(() => {
    if (activeIndex !== null) {
      document.body.classList.add("scroll-locked");
    } else {
      document.body.classList.remove("scroll-locked");
    }
    return () => {
      document.body.classList.remove("scroll-locked");
    };
  }, [activeIndex]);

  // Keyboard navigation
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + appeals.length) % appeals.length);
      }
      if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % appeals.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, appeals.length, onChangeIndex, onClose]);

  if (!appeal || activeIndex === null) return null;

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + appeals.length) % appeals.length);
  };

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % appeals.length);
  };

  const indexLabel = `${String(activeIndex + 1).padStart(2, "0")} / ${String(
    appeals.length
  ).padStart(2, "0")}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B0C0B]/95 flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.modals.appealInspect(appeal.senderName)}
    >
      <div
        className="w-full max-w-[920px] h-[88vh] sm:h-[90vh] bg-[#181E1A] border border-white/15 text-[#F4F1EA] flex flex-col overflow-hidden rounded-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Lightbox Header Bar */}
        <div className="px-3.5 py-2.5 border-b border-white/15 bg-[#181E1A] flex items-center justify-between gap-2 shrink-0 flex-wrap">
          <div className="min-w-0 flex items-center gap-2.5">
            <span className="px-2 py-0.5 bg-[#C2411D] text-[#F4F1EA] text-[10px] font-semibold rounded-md shrink-0">
              {indexLabel}
            </span>
            <div className="min-w-0">
              <div className="text-[10px] text-[#EAE5DA]/70 truncate font-medium">
                {appeal.refCode} · {t.modals.redactedLabel}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#F4F1EA] truncate">
                {appeal.senderName} · {appeal.city}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {/* Working 150% Zoom / Reset 100% Toggle */}
            <button
              onClick={toggleZoom}
              className={`inline-flex items-center gap-1.5 px-3 h-8 border text-[11px] font-medium transition-colors rounded-lg cursor-pointer ${
                zoomed
                  ? "bg-[#C2411D] border-[#C2411D] text-[#F4F1EA]"
                  : "border-white/20 bg-white/5 text-[#F4F1EA] hover:border-white/40 hover:bg-white/10"
              }`}
              aria-pressed={zoomed}
            >
              {zoomed ? (
                <>
                  <ZoomOut className="w-3.5 h-3.5" />
                  <span>{t.modals.resetZoom}</span>
                </>
              ) : (
                <>
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>{t.modals.zoomIn}</span>
                </>
              )}
            </button>

            {/* Previous / Next Appeal Arrows */}
            <button
              onClick={handlePrev}
              className="w-8 h-8 border border-white/20 hover:border-white/40 hover:bg-white/10 text-[#F4F1EA] flex items-center justify-center transition-colors rounded-lg cursor-pointer"
              aria-label="Previous appeal letter"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="w-8 h-8 border border-white/20 hover:border-white/40 hover:bg-white/10 text-[#F4F1EA] flex items-center justify-center transition-colors rounded-lg cursor-pointer"
              aria-label="Next appeal letter"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="w-8 h-8 border border-white/20 hover:border-[#C2411D] hover:bg-[#C2411D] text-[#F4F1EA] flex items-center justify-center transition-colors rounded-lg cursor-pointer"
              aria-label="Close appeal lightbox"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Viewport */}
        <div
          className={`flex-1 ${
            zoomed ? "overflow-auto p-4 sm:p-6" : "overflow-hidden p-2 sm:p-4"
          } bg-[#0E1210] flex items-center justify-center min-h-0`}
        >
          {hasImage ? (
            <div
              className={`transition-all duration-200 flex items-center justify-center ${
                zoomed ? "w-[150%] max-w-none" : "w-full h-full max-w-full max-h-full"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageUrl}
                alt={`Redacted email appeal snapshot from ${appeal.senderName}`}
                onError={() => setErrorForUrl(imageUrl)}
                className={`transition-all duration-200 border border-white/20 rounded-lg shadow-2xl ${
                  zoomed
                    ? "w-full h-auto object-contain cursor-zoom-out"
                    : "max-w-full max-h-full w-auto h-auto object-contain cursor-zoom-in"
                }`}
                onClick={toggleZoom}
              />
            </div>
          ) : (
            /* Clean Fallback Placeholder */
            <div className="w-full max-w-[640px] bg-[#F4F1EA] text-[#181E1A] border border-[#E2DDD3] p-6 space-y-4 shadow-xl rounded-lg">
              <div className="border-b border-[#E2DDD3] pb-3 flex items-center justify-between">
                <span className="text-xs text-[#C2411D] font-semibold">
                  {appeal.refCode}
                </span>
                <span className="text-[10px] text-[#181E1A]/60 font-medium">
                  {appeal.dateLabel}
                </span>
              </div>
              <div className="space-y-1">
                <div className="font-bold text-sm sm:text-base text-[#181E1A]">
                  {appeal.subject || "Citizen Appeal to High-Powered Committee"}
                </div>
                <div className="text-xs text-[#181E1A]/70">
                  From: {appeal.senderName} · {appeal.city}
                </div>
              </div>
              <div className="text-xs sm:text-sm text-[#181E1A]/85 leading-relaxed space-y-2 border-t border-[#E2DDD3] pt-3">
                {appeal.paragraphs && appeal.paragraphs.length > 0 ? (
                  appeal.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))
                ) : (
                  <p>{appeal.excerpt || appeal.snippet || "No snapshot image or excerpt available."}</p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Lightbox Footer */}
        <div className="px-4 py-2 border-t border-white/10 bg-[#181E1A] flex items-center justify-between gap-2 text-[#EAE5DA]/70 shrink-0">
          <span className="text-[10px] truncate font-medium">
            {zoomed
              ? "150% Zoom active — scroll to read"
              : "Tap Zoom In (150%) for close reading · Use arrows to browse"}
          </span>
          <span className="text-[10px] shrink-0 hidden sm:inline font-medium">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
