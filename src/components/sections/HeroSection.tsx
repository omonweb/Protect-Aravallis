"use client";

import { useState } from "react";
import Image from "next/image";
import { Mail, MessageCircle, Play } from "lucide-react";
import { SiteSettings } from "@/lib/cms/types";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { getTranslations } from "@/lib/i18n/translations";

interface HeroSectionProps {
  settings: SiteSettings;
}

function formatHeadline(headline: string, isHindi: boolean): string {
  if (!headline) return "Protect the Aravallis for future generations.";
  if (isHindi) return headline;
  if (headline.toUpperCase() === headline && headline.length > 5) {
    // Convert all-caps string to natural sentence case
    const lower = headline.toLowerCase();
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  }
  return headline;
}

export function HeroSection({ settings }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const { language, isHindi } = useLanguage();
  const t = getTranslations(language);

  const bgImageUrl = settings.heroBackgroundImageUrl || settings.heroImageUrl;
  const hasBgImage = Boolean(bgImageUrl && !imgFailed);

  const headlineRaw = isHindi
    ? (settings.heroHeadlineHi?.trim() || t.hero.defaultHeadline)
    : (settings.heroHeadline?.trim() || t.hero.defaultHeadline);

  const subheadline = isHindi
    ? (settings.heroSubheadlineHi?.trim() || t.hero.defaultSubheadline)
    : (settings.heroSubheadline?.trim() || t.hero.defaultSubheadline);

  const appealCta = isHindi
    ? t.hero.appealCta
    : (settings.heroAppealCtaLabel?.trim() || t.hero.appealCta);

  const clipCta = isHindi
    ? t.hero.clipCta
    : (settings.heroClipCtaLabel?.trim() || t.hero.clipCta);

  const voicesCta = isHindi
    ? t.hero.voicesCta
    : (settings.heroVoicesCtaLabel?.trim() || t.hero.voicesCta);

  const facts = isHindi
    ? t.hero.facts
    : (settings.facts && settings.facts.length > 0 ? settings.facts : t.hero.facts);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const yOffset = -72;
    const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  };

  return (
    <section id="top" className="relative w-full bg-[#181E1A] text-[#F4F1EA] overflow-hidden">
      {/* Background Image / Ambient Fallback */}
      <div className="absolute inset-0 select-none pointer-events-none overflow-hidden">
        {hasBgImage ? (
          <>
            <Image
              src={bgImageUrl!}
              alt="Aravalli landscape"
              fill
              priority
              onError={() => setImgFailed(true)}
              className="object-cover object-center scale-[1.01]"
            />
            {/* Dark-earthy gradient overlay: from-[#181E1A]/90 via-[#181E1A]/75 to-[#181E1A]/45 */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#181E1A]/90 via-[#181E1A]/75 to-[#181E1A]/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#181E1A] via-transparent to-transparent opacity-80" />
          </>
        ) : (
          /* Fallback when no image is uploaded */
          <svg
            viewBox="0 0 1440 720"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full opacity-10"
            aria-hidden="true"
          >
            <g fill="none" stroke="#F4F1EA" strokeWidth="0.8">
              <path d="M-40 520 Q 220 430, 480 485 T 1020 420 T 1500 470" />
              <path d="M-40 480 Q 240 380, 510 445 T 1040 375 T 1500 425" />
              <path d="M-40 440 Q 260 330, 540 405 T 1060 330 T 1500 380" />
              <path d="M-40 400 Q 280 285, 570 365 T 1080 285 T 1500 335" />
              <path d="M-40 360 Q 300 240, 600 325 T 1100 240 T 1500 290" />
              <path d="M-40 315 Q 320 190, 630 285 T 1120 195 T 1500 245" />
            </g>
          </svg>
        )}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-10 lg:py-0 lg:min-h-[calc(100svh-4rem)] flex flex-col justify-between">
        <div className="max-w-4xl space-y-4 sm:space-y-5 pb-8 lg:py-12 lg:my-auto">
          {/* Bilingual Tagline */}
          <p className="text-xs sm:text-sm font-medium tracking-wide text-stone-200/85">
            अरावली है तो हम हैं · We are because they are
          </p>

          {/* Headline (Warm Editorial Serif, Sentence Case) */}
          <h1 className="font-display font-medium tracking-tight leading-[1.12] sm:leading-[1.08] text-[#F4F1EA] text-4xl sm:text-5xl lg:text-[54px] break-words">
            {formatHeadline(headlineRaw, isHindi)}
          </h1>

          {/* Subheadline */}
          <p className="text-sm sm:text-base text-[#EAE5DA]/90 leading-relaxed font-normal max-w-3xl">
            {subheadline}
          </p>

          {/* 3-Tier CTA Hierarchy */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
            <button
              onClick={() => scrollToSection("appeals")}
              className="px-5 py-3 bg-[#C2411D] hover:bg-[#A63515] text-[#F4F1EA] text-xs sm:text-[13px] font-medium inline-flex items-center justify-center gap-2 transition-colors rounded-lg shadow-sm cursor-pointer"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>{appealCta}</span>
            </button>
            <button
              onClick={() => scrollToSection("participate")}
              className="px-5 py-3 border border-white/30 hover:border-white/60 bg-transparent hover:bg-white/10 text-[#F4F1EA] text-xs sm:text-[13px] font-medium inline-flex items-center justify-center gap-2 transition-colors rounded-lg cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>{clipCta}</span>
            </button>
            <button
              onClick={() => scrollToSection("voices")}
              className="px-2 py-2 text-stone-100/90 hover:text-white text-xs sm:text-[13px] font-medium inline-flex items-center justify-center gap-2 underline-offset-4 hover:underline transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current shrink-0" />
              <span>{voicesCta}</span>
            </button>
          </div>
        </div>

        {/* 3-Column Fact Strip with Soft Dividers */}
        <div className="border-t border-white/15 pt-6 pb-0 lg:pb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="py-3.5 first:pt-0 last:pb-0 md:py-0 md:px-6 md:first:pl-0 md:last:pr-0"
              >
                <div className="text-xs sm:text-[13px] font-semibold text-[#F29B72] mb-1">
                  {fact.label}
                </div>
                <p className="text-xs sm:text-[13px] text-[#EAE5DA]/90 leading-relaxed font-normal">
                  {fact.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
