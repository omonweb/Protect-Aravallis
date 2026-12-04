"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { PdfDocumentItem } from "@/lib/cms/types";
import { buildPdfDownloadUrl } from "@/lib/cms/validators";
import { DocumentPdfCategory, trackCampaignEvent } from "@/lib/analytics";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { getTranslations } from "@/lib/i18n/translations";
import { buildPdfFilename } from "./PdfDocumentCard";

interface AppealLightboxModalProps {
  items: PdfDocumentItem[];
  activeIndex: number | null;
  category?: DocumentPdfCategory;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
  onDownloadNotice?: (title: string) => void;
}

export function AppealLightboxModal({
  items,
  activeIndex,
  category,
  onChangeIndex,
  onClose,
  onDownloadNotice,
}: AppealLightboxModalProps) {
  const { language } = useLanguage();
  const t = getTranslations(language);

  const [zoomState, setZoomState] = useState<{ index: number | null; zoomed: boolean }>({
    index: activeIndex,
    zoomed: false,
  });
  const [errorForUrl, setErrorForUrl] = useState<string | null>(null);

  const item = activeIndex !== null ? items[activeIndex] : null;
  const zoomed = zoomState.index === activeIndex ? zoomState.zoomed : false;
  const coverUrl = item?.coverImageUrl?.trim() || "";
  const hasCover = Boolean(coverUrl && errorForUrl !== coverUrl);

  const toggleZoom = () => {
    setZoomState({ index: activeIndex, zoomed: !zoomed });
  };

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

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && items.length > 1) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
      if (e.key === "ArrowRight" && items.length > 1) {
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length, onChangeIndex, onClose]);

  if (!item || activeIndex === null) return null;

  const pdfUrl = item.pdfUrl?.trim() || "";
  const hasPdf = Boolean(pdfUrl);
  const downloadFilename = buildPdfFilename(item);
  const downloadUrl = hasPdf ? buildPdfDownloadUrl(pdfUrl, downloadFilename) : "";

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % items.length);
  };

  const indexLabel = `${String(activeIndex + 1).padStart(2, "0")} / ${String(
    items.length
  ).padStart(2, "0")}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B0C0B]/90 flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.modals.appealInspect(item.title)}
    >
      <div
        className={`w-full ${
          hasCover ? "max-w-[920px] h-[88vh] sm:h-[90vh]" : "max-w-[440px]"
        } bg-[#F4F1EA] border border-[#E2DDD3] text-[#181E1A] flex flex-col overflow-hidden rounded-xl shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="px-4 py-3 border-b border-[#E2DDD3] bg-[#EAE5DA] flex items-center justify-between gap-2 shrink-0 flex-wrap">
          <div className="min-w-0 flex items-center gap-2.5 flex-1">
            <span className="px-2 py-0.5 bg-[#C2411D] text-[#F4F1EA] text-[10px] font-semibold rounded-md shrink-0">
              {indexLabel}
            </span>
            <div className="text-xs sm:text-sm font-semibold text-[#181E1A] truncate">
              {item.title}
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {hasCover && (
              <button
                onClick={toggleZoom}
                className={`inline-flex items-center gap-1.5 px-2.5 h-8 border text-[11px] font-medium transition-colors rounded-lg cursor-pointer ${
                  zoomed
                    ? "bg-[#C2411D] border-[#C2411D] text-[#F4F1EA]"
                    : "border-[#E2DDD3] bg-white text-[#181E1A] hover:bg-[#181E1A] hover:text-[#F4F1EA]"
                }`}
                aria-pressed={zoomed}
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t.modals.resetZoom}</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t.modals.zoomIn}</span>
                  </>
                )}
              </button>
            )}

            {items.length > 1 && (
              <>
                <button
                  onClick={handlePrev}
                  className="w-8 h-8 border border-[#E2DDD3] bg-white hover:bg-[#181E1A] hover:text-[#F4F1EA] text-[#181E1A] flex items-center justify-center transition-colors rounded-lg cursor-pointer"
                  aria-label="Previous document"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-8 h-8 border border-[#E2DDD3] bg-white hover:bg-[#181E1A] hover:text-[#F4F1EA] text-[#181E1A] flex items-center justify-center transition-colors rounded-lg cursor-pointer"
                  aria-label="Next document"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}

            <button
              onClick={onClose}
              className="w-8 h-8 border border-[#E2DDD3] bg-white hover:border-[#C2411D] hover:bg-[#C2411D] hover:text-[#F4F1EA] text-[#181E1A] flex items-center justify-center transition-colors rounded-lg cursor-pointer"
              aria-label="Close document preview"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Viewport */}
        {hasCover ? (
          <div
            className={`flex-1 ${
              zoomed ? "overflow-auto p-4 sm:p-6" : "overflow-hidden p-3 sm:p-5"
            } bg-[#0E1210] flex items-center justify-center min-h-0`}
          >
            <div
              className={`transition-all duration-200 flex items-center justify-center ${
                zoomed ? "w-[150%] max-w-none" : "w-full h-full max-w-full max-h-full"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={coverUrl}
                alt={item.title}
                onError={() => setErrorForUrl(coverUrl)}
                className={`transition-all duration-200 border border-white/20 rounded-lg shadow-2xl ${
                  zoomed
                    ? "w-full h-auto object-contain cursor-zoom-out"
                    : "max-w-full max-h-full w-auto h-auto object-contain cursor-zoom-in"
                }`}
                onClick={toggleZoom}
              />
            </div>
          </div>
        ) : (
          /* Compact 3:4 Typographic Cover Frame (Matches PosterPreviewModal) */
          <div className="p-5 sm:p-6 bg-[#EAE5DA]/60 flex items-center justify-center">
            <div className="w-full max-w-[260px] aspect-[3/4] border border-[#E2DDD3] bg-[#FFFFFF] rounded-lg shadow-sm p-5 flex flex-col justify-between text-[#181E1A]">
              <div className="flex items-center justify-between pb-2.5 border-b border-[#E2DDD3]">
                <span className="inline-flex items-center gap-1.5 font-label text-[10px] font-semibold text-[#C2411D] uppercase">
                  <FileText className="w-3.5 h-3.5 shrink-0" />
                  {t.appeals.pdfDocumentLabel}
                </span>
                <span className="w-4 h-1 bg-[#C2411D]" aria-hidden="true" />
              </div>

              <div className="my-auto py-3">
                <h4 className="font-display font-semibold text-base sm:text-lg leading-snug text-[#181E1A]">
                  {item.title}
                </h4>
              </div>

              <div>
                <svg
                  viewBox="0 0 200 22"
                  className="w-full h-auto mb-2"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0 22 L38 7 L78 16 L124 3 L166 15 L200 8 L200 22 Z"
                    fill="#C2411D"
                    fillOpacity={0.85}
                  />
                </svg>
                <div className="pt-2 border-t border-[#E2DDD3] flex items-center justify-between gap-2 font-label text-[9px] text-[#181E1A]/65 uppercase">
                  <span>PROTECT THE ARAVALLIS</span>
                  <span>HPC</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer PDF Actions (Matches PosterPreviewModal) */}
        {hasPdf && (
          <div className="p-4 border-t border-[#E2DDD3] bg-[#F4F1EA] shrink-0">
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (category) {
                    trackCampaignEvent("document_pdf_action", {
                      category,
                      action: "view",
                    });
                  }
                }}
                className="inline-flex items-center justify-center gap-2 px-3 py-2.5 bg-[#181E1A] hover:bg-[#C2411D] text-[#F4F1EA] text-xs font-medium transition-colors rounded-lg shadow-xs text-center"
              >
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                <span>{t.appeals.viewPdf}</span>
              </a>
              <a
                href={downloadUrl}
                download={downloadFilename}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (category) {
                    trackCampaignEvent("document_pdf_action", {
                      category,
                      action: "download",
                    });
                  }
                  onDownloadNotice?.(item.title);
                }}
                className="inline-flex items-center justify-center gap-2 px-3 py-2.5 border border-[#E2DDD3] bg-white text-[#181E1A] hover:bg-[#181E1A] hover:text-[#F4F1EA] text-xs font-medium transition-colors rounded-lg shadow-xs text-center"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>{t.appeals.savePdf}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
