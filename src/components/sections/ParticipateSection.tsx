"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { DemoVideoItem, SamplePosterItem, SiteSettings } from "@/lib/cms/types";
import { buildWhatsAppUrl } from "@/lib/cms/validators";
import { ProtestPosterGraphic } from "../posters/ProtestPosterGraphic";
import { PosterPreviewModal } from "../posters/PosterPreviewModal";
import { VideoPreviewCard } from "../video/VideoPreviewCard";
import { VideoLightboxModal } from "../video/VideoLightboxModal";
import { Toast } from "../ui/Toast";
import { WhatsAppQrModal } from "../ui/WhatsAppQrModal";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { getTranslations } from "@/lib/i18n/translations";

const DEFAULT_GPS_APPS = {
  androidPrimary: {
    name: "GPS Map Video Camera",
    url: "https://play.google.com/store/apps/details?id=com.gpsmapcamera.gpsmapvideocamera",
  },
  androidBackup: {
    name: "Timestamp Camera",
    url: "https://play.google.com/store/apps/details?id=com.jeyluta.timestampcamerafree",
  },
  iosPrimary: {
    name: "GPS Map Video Camera: Geotag",
    url: "https://apps.apple.com/in/app/gps-map-video-camera-geotag/id1625067048",
  },
  iosBackup: {
    name: "Timestamp Camera Basic",
    url: "https://apps.apple.com/in/app/timestamp-camera-basic/id840110184",
  },
} as const;

interface ParticipateSectionProps {
  settings: SiteSettings;
  demoVideos: DemoVideoItem[];
  samplePosters: SamplePosterItem[];
}

function PosterCardThumbnail({ poster }: { poster: SamplePosterItem }) {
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
          className="w-full h-full object-cover object-center"
        />
      </div>
    );
  }

  return <ProtestPosterGraphic poster={poster} />;
}

export function ParticipateSection({
  settings,
  demoVideos,
  samplePosters,
}: ParticipateSectionProps) {
  const [activePoster, setActivePoster] = useState<SamplePosterItem | null>(null);
  const [activeDemoVideo, setActiveDemoVideo] = useState<DemoVideoItem | null>(null);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const { language, isHindi } = useLanguage();
  const t = getTranslations(language);

  const whatsappPhoneDigits = (
    settings.whatsappNumber?.trim() ||
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ||
    ""
  ).replace(/\D/g, "");

  const hasWhatsappNumber = whatsappPhoneDigits.length >= 10;

  const whatsappTemplate =
    settings.whatsappTemplate?.trim() || t.participate.defaultWhatsappTemplate;

  const whatsappUrl = useMemo(
    () =>
      hasWhatsappNumber
        ? buildWhatsAppUrl(whatsappPhoneDigits, whatsappTemplate)
        : "",
    [hasWhatsappNumber, whatsappPhoneDigits, whatsappTemplate]
  );

  const androidPrimaryApp = {
    name: settings.androidPrimaryApp?.name?.trim() || DEFAULT_GPS_APPS.androidPrimary.name,
    url: settings.androidPrimaryApp?.url?.trim() || DEFAULT_GPS_APPS.androidPrimary.url,
  };
  const androidBackupApp = {
    name: settings.androidBackupApp?.name?.trim() || DEFAULT_GPS_APPS.androidBackup.name,
    url: settings.androidBackupApp?.url?.trim() || DEFAULT_GPS_APPS.androidBackup.url,
  };
  const iosPrimaryApp = {
    name: settings.iosPrimaryApp?.name?.trim() || DEFAULT_GPS_APPS.iosPrimary.name,
    url: settings.iosPrimaryApp?.url?.trim() || DEFAULT_GPS_APPS.iosPrimary.url,
  };
  const iosBackupApp = {
    name: settings.iosBackupApp?.name?.trim() || DEFAULT_GPS_APPS.iosBackup.name,
    url: settings.iosBackupApp?.url?.trim() || DEFAULT_GPS_APPS.iosBackup.url,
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
    <section id="participate" className="w-full bg-[#F4F1EA] overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-14 space-y-8 sm:space-y-10">
        {/* Section Header */}
        <div className="border-b border-[#E2DDD3] pb-6 space-y-2">
          <h2 className="font-display font-semibold tracking-tight text-[#181E1A] leading-tight text-3xl sm:text-4xl lg:text-[46px]">
            {isHindi ? t.participate.heading : (settings.participateHeading?.trim() || t.participate.heading)}
          </h2>
          <p className="text-sm text-[#181E1A]/75 max-w-2xl">
            {isHindi ? t.participate.subheading : (settings.participateSubheading?.trim() || t.participate.subheading)}
          </p>
        </div>

        {/* STEP 01: SAMPLE POSTERS */}
        <div className="pb-10 border-b border-[#E2DDD3] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-2 lg:pr-4">
            <div className="text-xs font-semibold tracking-wide text-[#C2411D] mb-1">
              {t.participate.step1Tag}
            </div>
            <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-[#181E1A]">
              {t.participate.step1Title}
            </h3>
            <p className="text-xs sm:text-sm text-[#181E1A]/80 leading-relaxed">
              {t.participate.step1Desc}
            </p>
          </div>

          <div className="lg:col-span-8">
            {samplePosters.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {samplePosters.map((poster) => (
                  <button
                    key={poster.id}
                    onClick={() => setActivePoster(poster)}
                    className="group text-left space-y-2 focus:outline-none cursor-pointer"
                  >
                    <div className="transition-transform duration-150 group-hover:-translate-y-1">
                      <PosterCardThumbnail poster={poster} />
                    </div>
                    <div className="flex items-center justify-between border-b border-[#E2DDD3] pb-1.5">
                      <span className="text-[10px] text-[#181E1A]/70 font-medium">
                        {poster.refCode}
                      </span>
                      <span className="text-[11px] text-[#C2411D] group-hover:underline inline-flex items-center gap-0.5 font-medium">
                        View / Save
                        <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="border border-dashed border-[#E2DDD3] bg-[#EAE5DA]/45 rounded-xl px-5 py-6 text-xs text-[#181E1A]/65 font-medium">
                {t.participate.postersComingSoon}
              </div>
            )}
          </div>
        </div>

        {/* STEP 02: RECORD A 10-SECOND GEOTAGGED CLIP */}
        <div className="pb-10 border-b border-[#E2DDD3] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-2 lg:pr-4">
            <div className="text-xs font-semibold tracking-wide text-[#C2411D] mb-1">
              {t.participate.step2Tag}
            </div>
            <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-[#181E1A]">
              {t.participate.step2Title}
            </h3>
            <p className="text-xs sm:text-sm text-[#181E1A]/80 leading-relaxed">
              {t.participate.step2Desc}
            </p>
          </div>

          <div className="lg:col-span-8 space-y-7">
            {/* Android & iOS Store Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Android */}
              <div className="bg-[#EAE5DA] border border-[#E2DDD3] p-4 space-y-3 rounded-xl shadow-xs">
                <div className="flex items-center justify-between border-b border-[#E2DDD3] pb-2">
                  <span className="text-xs font-semibold text-[#181E1A]">
                    Android / Play Store
                  </span>
                  <span className="text-[10px] text-[#181E1A]/60 font-medium">Video Stamp</span>
                </div>
                <a
                  href={androidPrimaryApp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#181E1A] hover:bg-[#C2411D] text-[#F4F1EA] text-xs font-medium transition-colors rounded-lg"
                >
                  <span>{androidPrimaryApp.name}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                <a
                  href={androidBackupApp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 border border-[#E2DDD3] bg-[#F4F1EA] hover:border-[#181E1A] text-xs text-[#181E1A] transition-colors rounded-lg"
                >
                  <span>
                    {androidBackupApp.name.toLowerCase().startsWith("backup:")
                      ? androidBackupApp.name
                      : `Backup: ${androidBackupApp.name}`}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>

              {/* iOS */}
              <div className="bg-[#EAE5DA] border border-[#E2DDD3] p-4 space-y-3 rounded-xl shadow-xs">
                <div className="flex items-center justify-between border-b border-[#E2DDD3] pb-2">
                  <span className="text-xs font-semibold text-[#181E1A]">
                    iOS / App Store
                  </span>
                  <span className="text-[10px] text-[#181E1A]/60 font-medium">Video Stamp</span>
                </div>
                <a
                  href={iosPrimaryApp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#181E1A] hover:bg-[#C2411D] text-[#F4F1EA] text-xs font-medium transition-colors rounded-lg"
                >
                  <span>{iosPrimaryApp.name}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                <a
                  href={iosBackupApp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 border border-[#E2DDD3] bg-[#F4F1EA] hover:border-[#181E1A] text-xs text-[#181E1A] transition-colors rounded-lg"
                >
                  <span>
                    {iosBackupApp.name.toLowerCase().startsWith("backup:")
                      ? iosBackupApp.name
                      : `Backup: ${iosBackupApp.name}`}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </div>

            {/* GPS Lock 3-Second Callout */}
            <div className="bg-[#EAE5DA] border-l-4 border-[#C2411D] rounded-r-lg px-4 py-3 text-xs sm:text-[13px] text-[#181E1A] leading-relaxed">
              <span className="font-semibold text-xs text-[#C2411D] mr-2">
                {t.participate.gpsLockLabel}
              </span>
              {isHindi ? t.participate.gpsLockNotice : (settings.gpsLockNotice?.trim() || t.participate.gpsLockNotice)}
            </div>

            {/* Playable 9:16 Demo Videos */}
            {demoVideos.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[#E2DDD3] pb-2">
                  <span className="text-xs font-semibold text-[#181E1A]">
                    {t.participate.demoHeader}
                  </span>
                  <span className="text-[10px] text-[#181E1A]/60 font-medium">{t.participate.tapToPlayDemo}</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
                  {demoVideos.map((demo) => (
                    <div key={demo.id} className="w-full max-w-[220px]">
                      <VideoPreviewCard
                        video={demo}
                        compact
                        onClick={() => setActiveDemoVideo(demo)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* STEP 03: SEND VIA WHATSAPP */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-2 lg:pr-4">
            <div className="text-xs font-semibold tracking-wide text-[#C2411D] mb-1">
              {t.participate.step3Tag}
            </div>
            <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-[#181E1A]">
              {t.participate.step3Title}
            </h3>
            <p className="text-xs sm:text-sm text-[#181E1A]/80 leading-relaxed">
              {t.participate.step3Desc}
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="bg-[#EAE5DA] border border-[#E2DDD3] rounded-xl p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-xs">
              <div className={hasWhatsappNumber ? "lg:col-span-8 space-y-4" : "lg:col-span-12 space-y-4"}>
                {/* Pre-filled Message Box */}
                <div className="bg-[#F4F1EA] border border-[#E2DDD3] p-3.5 space-y-2 rounded-lg">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] text-[#181E1A]/70 font-medium">
                      {t.participate.whatsappPreLabel}
                    </span>
                    <button
                      onClick={() =>
                        copyToClipboard(
                          whatsappTemplate,
                          "whatsapp",
                          t.participate.messageCopiedToast
                        )
                      }
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#181E1A] hover:text-[#C2411D] transition-colors cursor-pointer"
                    >
                      {copiedKey === "whatsapp" ? (
                        <>
                          <Check className="w-3 h-3 text-[#1C4532]" />
                          <span>{t.appeals.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>{t.participate.copyMessage}</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs font-medium text-[#181E1A] leading-relaxed">
                    “{whatsappTemplate}”
                  </p>
                </div>

                {hasWhatsappNumber ? (
                  <>
                    {/* Mobile: direct WhatsApp app launch */}
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="md:hidden w-full py-3.5 bg-[#1C4532] hover:bg-[#143324] text-[#F4F1EA] text-xs font-medium inline-flex items-center justify-center gap-2.5 transition-colors rounded-lg shadow-xs"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>{t.participate.sendWhatsappBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </a>

                    {/* Desktop / PC: open dynamic QR Code modal with WhatsApp Web fallback */}
                    <button
                      type="button"
                      onClick={() => setQrModalOpen(true)}
                      className="hidden md:inline-flex w-full py-3.5 bg-[#1C4532] hover:bg-[#143324] text-[#F4F1EA] text-xs font-medium items-center justify-center gap-2.5 transition-colors rounded-lg shadow-xs cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>{t.participate.sendWhatsappBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </>
                ) : (
                  <div className="w-full py-3.5 px-4 bg-[#F4F1EA] border border-[#E2DDD3] text-[#181E1A]/80 text-xs font-medium rounded-lg text-center">
                    {t.participate.whatsappUpdatingSoon}
                  </div>
                )}

                <p className="text-[11.5px] text-[#181E1A]/70 leading-relaxed">
                  {t.participate.consentText}
                </p>
              </div>

              {/* Desktop-Only Dynamic QR Code */}
              {hasWhatsappNumber && (
                <div className="hidden md:flex lg:col-span-4 lg:border-l border-t lg:border-t-0 border-[#E2DDD3] pt-5 lg:pt-0 lg:pl-6 flex-col items-center text-center space-y-2.5">
                  <div className="p-2.5 bg-white border border-[#E2DDD3] rounded-lg shadow-xs">
                    <QRCodeSVG
                      value={whatsappUrl}
                      size={126}
                      bgColor="#FFFFFF"
                      fgColor="#181E1A"
                      level="M"
                    />
                  </div>
                  <div className="text-[10.5px] text-[#181E1A]/80 leading-snug font-medium">
                    {t.participate.qrPrompt}
                  </div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1C4532] hover:underline"
                  >
                    <span>{t.participate.openWhatsappWeb}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Poster Preview Modal */}
      <PosterPreviewModal
        poster={activePoster}
        onClose={() => setActivePoster(null)}
        onDownloadNotice={(format, label) =>
          setToastMessage(t.modals.downloadNotice(format, label))
        }
      />

      {/* Demo Video Modal */}
      {activeDemoVideo && (
        <VideoLightboxModal
          key={activeDemoVideo.id}
          video={activeDemoVideo}
          onClose={() => setActiveDemoVideo(null)}
        />
      )}

      {/* WhatsApp Desktop QR Code Modal */}
      {hasWhatsappNumber && (
        <WhatsAppQrModal
          isOpen={qrModalOpen}
          onClose={() => setQrModalOpen(false)}
          whatsappUrl={whatsappUrl}
          templateMessage={whatsappTemplate}
        />
      )}

      {/* Toast Notification */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </section>
  );
}
