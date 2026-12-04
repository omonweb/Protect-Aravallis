"use client";

import { sendGAEvent } from "@next/third-parties/google";

export type DocumentPdfCategory = "official_letter" | "citizen_appeal";
export type DocumentPdfAction = "view" | "download";

export interface CampaignAnalyticsEventMap {
  appeal_draft_copied: {
    location: string;
  };
  document_pdf_action: {
    category: DocumentPdfCategory;
    action: DocumentPdfAction;
  };
  poster_downloaded: {
    poster_title: string;
  };
}

export type CampaignEventName = keyof CampaignAnalyticsEventMap;

/**
 * Safely sends a GA4 event via @next/third-parties/google.
 * Acts as a no-op during SSR/tests or when NEXT_PUBLIC_GA_MEASUREMENT_ID is unset.
 */
export function trackCampaignEvent<K extends CampaignEventName>(
  eventName: K,
  params: CampaignAnalyticsEventMap[K]
): void {
  if (typeof window === "undefined") return;

  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  if (!gaId) return;

  try {
    sendGAEvent("event", eventName, params);
  } catch {
    // Analytics must never interrupt user actions
  }
}
