"use client";

import { CitizenAppealItem } from "@/lib/cms/types";
import { PdfDocumentCard } from "./PdfDocumentCard";

interface AppealSnapshotCardProps {
  appeal: CitizenAppealItem;
  onClick: () => void;
  onDownloadNotice?: (title: string) => void;
}

export function AppealSnapshotCard({
  appeal,
  onClick,
  onDownloadNotice,
}: AppealSnapshotCardProps) {
  return (
    <PdfDocumentCard
      item={appeal}
      category="citizen_appeal"
      onPreview={onClick}
      onDownloadNotice={onDownloadNotice}
    />
  );
}
