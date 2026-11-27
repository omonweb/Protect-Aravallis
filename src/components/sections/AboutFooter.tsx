"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SiteSettings } from "@/lib/cms/types";
import { TopographicHairlineMark } from "../ui/TopographicHairlineMark";
import { Toast } from "../ui/Toast";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { getTranslations } from "@/lib/i18n/translations";

interface AboutFooterProps {
  settings: SiteSettings;
}

export function AboutFooter({ settings }: AboutFooterProps) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const { language, isHindi } = useLanguage();
  const t = getTranslations(language);

  const copyToClipboard = (text: string, label: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setToastMessage(`Copied ${label}: ${text}`);
  };

  const aboutText = isHindi
    ? (settings.aboutTextHi?.trim() || settings.aboutText)
    : settings.aboutText;

  const channels = [
    {
      label: t.footer.appealsDeskLabel,
      value: settings.appealsDeskEmail,
      onClick: () => copyToClipboard(settings.appealsDeskEmail, t.footer.appealsDeskLabel),
    },
    {
      label: t.footer.whatsappDeskLabel,
      value: settings.whatsappDisplayLabel,
      onClick: () =>
        copyToClipboard(settings.whatsappDisplayLabel, t.footer.whatsappDeskLabel),
    },
    {
      label: "Instagram",
      value: settings.instagramHandle,
      url: settings.instagramUrl,
    },
    {
      label: "X (Twitter)",
      value: settings.xHandle,
      url: settings.xUrl,
    },
  ];

  return (
    <footer id="about" className="w-full bg-[#181E1A] text-[#F4F1EA] border-t border-white/10 overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-14 space-y-8 sm:space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Masthead & About Us */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <TopographicHairlineMark light />
              <span className="font-display font-semibold text-2xl tracking-tight text-[#F4F1EA]">
                {t.brand.title}
              </span>
            </div>
            <p className="text-sm text-[#EAE5DA]/80 leading-relaxed max-w-lg">
              {aboutText}
            </p>
          </div>

          {/* Right Column: Contacts & Channels */}
          <div className="lg:col-span-6 space-y-3">
            <h3 className="font-display font-semibold text-lg text-[#F4F1EA]">
              {t.footer.contactsHeading}
            </h3>
            <div className="border-t border-white/10">
              {channels.map((ch) =>
                ch.url ? (
                  <a
                    key={ch.label}
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full flex items-center justify-between gap-4 py-3 px-2 border-b border-white/10 hover:bg-white/[0.05] text-left transition-colors rounded-lg focus:outline-none cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-[10.5px] text-[#EAE5DA]/60">
                        {ch.label}
                      </div>
                      <div className="text-sm text-[#F4F1EA] group-hover:text-[#C2411D] transition-colors truncate mt-0.5 font-medium">
                        {ch.value}
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#EAE5DA]/50 group-hover:text-[#C2411D] shrink-0 transition-colors" />
                  </a>
                ) : (
                  <button
                    key={ch.label}
                    onClick={ch.onClick}
                    className="group w-full flex items-center justify-between gap-4 py-3 px-2 border-b border-white/10 hover:bg-white/[0.05] text-left transition-colors rounded-lg focus:outline-none cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-[10.5px] text-[#EAE5DA]/60">
                        {ch.label}
                      </div>
                      <div className="text-sm text-[#F4F1EA] group-hover:text-[#C2411D] transition-colors truncate mt-0.5 font-medium">
                        {ch.value}
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#EAE5DA]/50 group-hover:text-[#C2411D] shrink-0 transition-colors" />
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-[#EAE5DA]/60 font-medium break-words">
          <span>{t.footer.copyright}</span>
          <span>{t.footer.subline}</span>
        </div>
      </div>

      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </footer>
  );
}
