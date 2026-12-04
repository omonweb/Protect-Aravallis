"use client";

import { useState } from "react";
import { Download, ExternalLink, FileText } from "lucide-react";
import { PdfDocumentItem } from "@/lib/cms/types";
import { buildPdfDownloadUrl } from "@/lib/cms/validators";
import { DocumentPdfCategory, trackCampaignEvent } from "@/lib/analytics";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { getTranslations } from "@/lib/i18n/translations";

interface PdfDocumentCardProps {
  item: PdfDocumentItem;
  category?: DocumentPdfCategory;
  onPreview: () => void;
  onDownloadNotice?: (title: string) => void;
}

export function buildPdfFilename(item: PdfDocumentItem): string {
  const customName = item.pdfFileName?.trim();
  if (customName) {
    return customName.toLowerCase().endsWith(".pdf") ? customName : `${customName}.pdf`;
  }
  const slug = item.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
  return `${slug || "aravalli-document"}.pdf`;
}

export function PdfDocumentCard({
  item,
  category,
  onPreview,
  onDownloadNotice,
}: PdfDocumentCardProps) {
  const [imgError, setImgError] = useState(false);
  const { language } = useLanguage();
  const t = getTranslations(language);

  const coverUrl = item.coverImageUrl?.trim() || "";
  const hasCover = Boolean(coverUrl && !imgError);
  const pdfUrl = item.pdfUrl?.trim() || "";
  const hasPdf = Boolean(pdfUrl);
  const downloadFilename = buildPdfFilename(item);
  const downloadUrl = hasPdf ? buildPdfDownloadUrl(pdfUrl, downloadFilename) : "";

  return (
    <article className="group w-full min-w-0 flex flex-col space-y-2">
      {/* 3:4 Top Preview Area (Matches Sample Posters Exact Proportions) */}
      <button
        type="button"
        onClick={onPreview}
        className="w-full text-left focus:outline-none cursor-pointer transition-transform duration-150 group-hover:-translate-y-1"
        aria-label={t.modals.appealInspect(item.title)}
      >
        {hasCover ? (
          <div className="w-full aspect-[3/4] border border-[#E2DDD3] overflow-hidden bg-[#181E1A] rounded-lg shadow-xs">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={coverUrl}
              alt={item.title}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center"
            />
          </div>
        ) : (
          /* Minimalist Typographic PDF Cover Placeholder */
          <div className="w-full aspect-[3/4] border border-[#E2DDD3] bg-[#FFFFFF] rounded-lg shadow-xs p-3.5 sm:p-4 flex flex-col justify-between text-[#181E1A] select-none">
            <div className="flex items-center justify-between pb-2 border-b border-[#E2DDD3]">
              <span className="inline-flex items-center gap-1 font-label text-[9px] font-semibold text-[#C2411D] uppercase">
                <FileText className="w-3 h-3 shrink-0" />
                PDF
              </span>
              <span className="w-3.5 h-1 bg-[#C2411D]" aria-hidden="true" />
            </div>

            <div className="my-auto py-2">
              <div className="font-display font-semibold text-[13px] sm:text-sm leading-snug text-[#181E1A] line-clamp-5">
                {item.title}
              </div>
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
              <div className="pt-1.5 border-t border-[#E2DDD3] flex items-center justify-between gap-1 font-label text-[8px] text-[#181E1A]/60 uppercase">
                <span>PROTECT THE ARAVALLIS</span>
                <span>HPC</span>
              </div>
            </div>
          </div>
        )}
      </button>

      {/* Compact Card Footer: 2-line Clamped Title + View / Save PDF Actions */}
      <div className="space-y-2 pt-0.5">
        <h4 className="text-xs font-semibold text-[#181E1A] group-hover:text-[#C2411D] transition-colors leading-snug line-clamp-2 min-h-[2.125rem]">
          {item.title}
        </h4>

        {hasPdf && (
          <div className="grid grid-cols-2 gap-1.5 pb-1.5 border-b border-[#E2DDD3]">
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
              className="inline-flex items-center justify-center gap-1 px-2 py-1.5 bg-[#181E1A] hover:bg-[#C2411D] text-[#F4F1EA] text-[11px] font-medium transition-colors rounded-md shadow-xs text-center"
            >
              <ExternalLink className="w-3 h-3 shrink-0" />
              <span className="truncate">{t.appeals.viewPdf}</span>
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
              className="inline-flex items-center justify-center gap-1 px-2 py-1.5 border border-[#E2DDD3] bg-white text-[#181E1A] hover:bg-[#181E1A] hover:text-[#F4F1EA] text-[11px] font-medium transition-colors rounded-md shadow-xs text-center"
            >
              <Download className="w-3 h-3 shrink-0" />
              <span className="truncate">{t.appeals.savePdf}</span>
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
