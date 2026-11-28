export const GMAIL_MAX_ENCODED_BODY_LENGTH = 1500;
export const GMAIL_CLIPBOARD_PLACEHOLDER =
  "[Appeal copied to clipboard — press Ctrl+V (Windows) or Cmd+V (Mac) here to paste, then click Send]";

export interface AppealUrlParams {
  toEmail: string;
  ccEmail: string;
  subject: string;
  body?: string | null;
}

/**
 * Builds the Gmail web compose URL, replacing long bodies with a clipboard paste prompt
 * so Google's URL length limit never triggers a 400 Bad Request.
 */
export function buildGmailComposeUrl(params: AppealUrlParams): string {
  const { toEmail, ccEmail, subject, body } = params;
  const safeBody = body == null || body === "null" ? "" : body;
  const encodedBodyLength = encodeURIComponent(safeBody).length;
  const gmailBody =
    encodedBodyLength < GMAIL_MAX_ENCODED_BODY_LENGTH
      ? safeBody
      : GMAIL_CLIPBOARD_PLACEHOLDER;

  const searchParams = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: toEmail || "",
    cc: ccEmail || "",
    su: subject || "",
    body: gmailBody,
  });

  return `https://mail.google.com/mail/?${searchParams.toString()}`;
}

export function buildAppealUrls(params: AppealUrlParams): {
  gmailUrl: string;
  mailtoUrl: string;
} {
  const { toEmail, ccEmail, subject, body } = params;
  const safeBody = body == null || body === "null" ? "" : body;

  const gmailUrl = buildGmailComposeUrl(params);
  const mailtoUrl = `mailto:${encodeURIComponent(toEmail || "")}?cc=${encodeURIComponent(
    ccEmail || ""
  )}&subject=${encodeURIComponent(subject || "")}&body=${encodeURIComponent(safeBody)}`;

  return { gmailUrl, mailtoUrl };
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = phone.replace(/\D/g, "");
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

export function formatWhatsAppNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return `+${digits}`;
}

export function validateVideoAsset(fileMeta: {
  mimeType?: string;
  size?: number;
}): { valid: boolean; error?: string } {
  const MAX_SIZE_BYTES = 8 * 1024 * 1024; // 8 MB

  if (fileMeta.mimeType && fileMeta.mimeType !== "video/mp4") {
    return {
      valid: false,
      error: "Only MP4 videos (video/mp4) are allowed.",
    };
  }

  if (fileMeta.size !== undefined && fileMeta.size > MAX_SIZE_BYTES) {
    return {
      valid: false,
      error: `Video size exceeds 8 MB limit (${(fileMeta.size / (1024 * 1024)).toFixed(1)} MB).`,
    };
  }

  return { valid: true };
}

export function filterAndPaginateVideos<T extends { regionSlug?: string }>(
  videos: T[],
  regionSlug?: string | null,
  limit?: number
): { items: T[]; total: number; hasMore: boolean } {
  const isAll = !regionSlug || regionSlug.toLowerCase() === "all";
  const filtered = isAll
    ? videos
    : videos.filter(
        (v) =>
          v.regionSlug &&
          v.regionSlug.toLowerCase() === regionSlug.toLowerCase()
      );

  const total = filtered.length;
  const items = limit !== undefined ? filtered.slice(0, limit) : filtered;
  const hasMore = items.length < total;

  return { items, total, hasMore };
}

export function paginateItems<T>(
  items: T[],
  limit: number
): { items: T[]; total: number; hasMore: boolean } {
  const total = items.length;
  const sliced = items.slice(0, limit);
  const hasMore = sliced.length < total;

  return { items: sliced, total, hasMore };
}
