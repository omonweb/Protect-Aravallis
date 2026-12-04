"use client";

import { useEffect, useState } from "react";
import { Download, FileText, X } from "lucide-react";
import { SamplePosterItem } from "@/lib/cms/types";
import { buildPdfDownloadUrl } from "@/lib/cms/validators";
import { trackCampaignEvent } from "@/lib/analytics";
import { ProtestPosterGraphic } from "./ProtestPosterGraphic";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { getTranslations } from "@/lib/i18n/translations";

interface PosterPreviewModalProps {
  poster: SamplePosterItem | null;
  onClose: () => void;
  onDownloadNotice?: (format: string, label: string) => void;
}

function PosterModalVisual({ poster }: { poster: SamplePosterItem }) {
  const [imgError, setImgError] = useState(false);
  const hasImage = Boolean(poster.previewImageUrl && poster.previewImageUrl.trim().length > 0);

  if (hasImage && !imgError) {
    return (
      <div className="w-full aspect-[3/4] border border-[#E2DDD3] overflow-hidden bg-[#181E1A] rounded-lg shadow-xs">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={poster.previewImageUrl}
          alt={poster.title}
          onError={() => setImgError(true)}
          className="w-full h-full object-contain object-center"
        />
      </div>
    );
  }

  return <ProtestPosterGraphic poster={poster} large />;
}

export function PosterPreviewModal({
  poster,
  onClose,
  onDownloadNotice,
}: PosterPreviewModalProps) {
  const { language } = useLanguage();
  const t = getTranslations(language);

  useEffect(() => {
    if (poster) {
      document.body.classList.add("scroll-locked");
    } else {
      document.body.classList.remove("scroll-locked");
    }
    return () => {
      document.body.classList.remove("scroll-locked");
    };
  }, [poster]);

  useEffect(() => {
    if (!poster) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [poster, onClose]);

  if (!poster) return null;

  const handleDownload = (format: string) => {
    if (format === "PDF") {
      trackCampaignEvent("poster_downloaded", {
        poster_title: poster.title,
      });
    }
    onDownloadNotice?.(format, poster.title);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B0C0B]/90 flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Sample poster preview: ${poster.title}`}
    >
      <div
        className="w-full max-w-[420px] max-h-[92vh] bg-[#F4F1EA] border border-[#E2DDD3] overflow-y-auto rounded-xl shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#E2DDD3] bg-[#EAE5DA] shrink-0">
          <div>
            <div className="text-[10px] text-[#181E1A]/60 font-medium">{poster.refCode}</div>
            <div className="text-sm font-semibold text-[#181E1A]">
              {t.modals.samplePosterTitle}
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 border border-[#E2DDD3] hover:bg-[#181E1A] hover:text-[#F4F1EA] flex items-center justify-center transition-colors rounded-lg cursor-pointer"
            aria-label="Close poster preview"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Poster Visual Frame */}
        <div className="p-5 sm:p-6 bg-[#EAE5DA]/60 flex items-center justify-center">
          <div className="w-full max-w-[280px]">
            <PosterModalVisual poster={poster} />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-[#E2DDD3] bg-[#F4F1EA] space-y-3 shrink-0">
          <p className="text-xs text-[#181E1A]/80 leading-relaxed">
            Print on A4, display full-screen on a tablet or laptop, or use as reference while
            recording your 10-second geotagged clip.
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={buildPdfDownloadUrl(
                poster.pdfUrl,
                `${poster.refCode.replace(/\s+/g, "_")}.pdf`
              )}
              download={`${poster.refCode.replace(/\s+/g, "_")}.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleDownload("PDF")}
              className="inline-flex items-center justify-center gap-2 px-3 py-2.5 bg-[#181E1A] hover:bg-[#C2411D] text-[#F4F1EA] text-xs font-medium transition-colors rounded-lg shadow-xs text-center"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>{t.modals.downloadPdf}</span>
            </a>
            <a
              href={poster.previewImageUrl || "#"}
              download={`${poster.refCode.replace(/\s+/g, "_")}.jpg`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleDownload("Image")}
              className="inline-flex items-center justify-center gap-2 px-3 py-2.5 border border-[#E2DDD3] bg-white text-[#181E1A] hover:bg-[#181E1A] hover:text-[#F4F1EA] text-xs font-medium transition-colors rounded-lg shadow-xs text-center"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>{t.modals.downloadPng}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
