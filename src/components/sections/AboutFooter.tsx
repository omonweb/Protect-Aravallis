"use client";

import { useState } from "react";
import { ArrowUpRight, Copy, Mail } from "lucide-react";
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

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    const yOffset = -72;
    const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  };

  const aboutText = isHindi
    ? (settings.aboutTextHi?.trim() || t.footer.aboutText)
    : (settings.aboutText?.trim() || t.footer.aboutText);

  const quickLinks = [
    { label: t.nav.demands, id: "charter" },
    { label: t.nav.appeals, id: "appeals" },
    { label: t.nav.voices, id: "voices" },
    { label: t.nav.participate, id: "participate" },
  ];

  const emailContacts = [
    {
      label: t.footer.hpcEmailLabel,
      value: settings.hpcToEmail,
    },
    {
      label: t.footer.appealsDeskLabel,
      value: settings.appealsDeskEmail,
    },
  ];

  return (
    <footer id="about" className="w-full bg-[#181E1A] text-[#F4F1EA] border-t border-white/10 overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-14 space-y-8 sm:space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Campaign Mission */}
          <div className="lg:col-span-5 space-y-4">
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

          {/* Middle Column: Quick Section Anchors */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-semibold text-lg text-[#F4F1EA]">
              {t.footer.quickLinksHeading}
            </h3>
            <nav className="border-t border-white/10" aria-label="Footer section links">
              {quickLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="group w-full flex items-center justify-between gap-3 py-2.5 px-2 border-b border-white/10 hover:bg-white/[0.05] text-left transition-colors rounded-lg focus:outline-none cursor-pointer"
                >
                  <span className="text-sm text-[#EAE5DA] group-hover:text-[#C2411D] transition-colors font-medium">
                    {link.label}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#EAE5DA]/50 group-hover:text-[#C2411D] shrink-0 transition-colors" />
                </button>
              ))}
            </nav>
          </div>

          {/* Right Column: HPC Appeal & Direct Email Contact */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="font-display font-semibold text-lg text-[#F4F1EA]">
              {t.footer.contactsHeading}
            </h3>
            <div className="border-t border-white/10">
              {emailContacts.map((contact) => (
                <button
                  key={contact.label}
                  type="button"
                  onClick={() => copyToClipboard(contact.value, contact.label)}
                  className="group w-full flex items-center justify-between gap-4 py-3 px-2 border-b border-white/10 hover:bg-white/[0.05] text-left transition-colors rounded-lg focus:outline-none cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-[10.5px] text-[#EAE5DA]/60">
                      {contact.label}
                    </div>
                    <div className="text-sm text-[#F4F1EA] group-hover:text-[#C2411D] transition-colors truncate mt-0.5 font-medium">
                      {contact.value}
                    </div>
                  </div>
                  <Copy className="w-4 h-4 text-[#EAE5DA]/50 group-hover:text-[#C2411D] shrink-0 transition-colors" />
                </button>
              ))}
            </div>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => scrollToSection("appeals")}
                className="w-full py-2.5 px-4 bg-[#C2411D] hover:bg-[#A63515] text-[#F4F1EA] text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors rounded-lg cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>{t.footer.sendAppealCta}</span>
              </button>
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
