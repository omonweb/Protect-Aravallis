export const GMAIL_MAX_ENCODED_BODY_LENGTH = 1500;
export const GMAIL_CLIPBOARD_PLACEHOLDER =
  "[press Ctrl+V on your keyboard to paste the FULL DRAFT, Add your Name, City and State at the end then click Send]";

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

/**
 * Resolves a PDF download URL, appending Sanity CDN's `?dl=` parameter when hosted on
 * `cdn.sanity.io` so desktop and mobile browsers force a file download cleanly.
 */
export function buildPdfDownloadUrl(pdfUrl?: string | null, filename?: string): string {
  const trimmed = typeof pdfUrl === "string" ? pdfUrl.trim() : "";
  if (!trimmed) return "";

  try {
    const parsed = new URL(trimmed);
    if (parsed.hostname.endsWith("sanity.io")) {
      parsed.searchParams.set("dl", filename ? filename.trim() : "");
      return parsed.toString();
    }
    return trimmed;
  } catch {
    return trimmed;
  }
}

/**
 * Validates that a URL is non-empty and uses http(s) protocol.
 */
export function isValidHttpUrl(url?: string | null): boolean {
  const trimmed = typeof url === "string" ? url.trim() : "";
  if (!trimmed) return false;

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

const RESERVED_SOCIAL_SEGMENTS = new Set([
  "p",
  "reel",
  "reels",
  "stories",
  "explore",
  "intent",
  "i",
  "share",
  "home",
  "search",
]);

/**
 * Formats a social handle for display next to its icon, normalizing a leading `@`
 * or extracting the profile handle from the URL when the handle field is blank.
 */
export function formatSocialHandleLabel(
  handle?: string | null,
  url?: string | null,
  fallbackLabel = ""
): string {
  const trimmedHandle = typeof handle === "string" ? handle.trim() : "";
  if (trimmedHandle) {
    const stripped = trimmedHandle.replace(/^@+/, "").trim();
    if (stripped) {
      return `@${stripped}`;
    }
  }

  const trimmedUrl = typeof url === "string" ? url.trim() : "";
  if (trimmedUrl) {
    try {
      const parsed = new URL(trimmedUrl);
      const segments = parsed.pathname
        .split("/")
        .map((s) => s.trim())
        .filter(Boolean);
      if (segments.length === 1) {
        const slug = segments[0].replace(/^@+/, "");
        if (slug && !RESERVED_SOCIAL_SEGMENTS.has(slug.toLowerCase())) {
          return `@${slug}`;
        }
      }
    } catch {
      // Ignore malformed URLs and fall back cleanly
    }
  }

  return fallbackLabel;
}
