"use client";

import { OfficialLetterItem } from "@/lib/cms/types";
import { PdfDocumentCard } from "./PdfDocumentCard";

interface OfficialLetterCardProps {
  letter: OfficialLetterItem;
  onPreview: () => void;
  onDownloadNotice?: (title: string) => void;
}

export function OfficialLetterCard({
  letter,
  onPreview,
  onDownloadNotice,
}: OfficialLetterCardProps) {
  return (
    <PdfDocumentCard
      item={letter}
      category="official_letter"
      onPreview={onPreview}
      onDownloadNotice={onDownloadNotice}
    />
  );
}
