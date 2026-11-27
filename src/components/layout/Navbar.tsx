"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Mail, Menu, MessageCircle, X } from "lucide-react";
import { SiteSettings } from "@/lib/cms/types";
import { TopographicHairlineMark } from "../ui/TopographicHairlineMark";
import { LanguageToggle } from "../ui/LanguageToggle";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { getTranslations } from "@/lib/i18n/translations";

interface NavbarProps {
  settings?: SiteSettings;
}

export function Navbar({ settings }: NavbarProps = {}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, isHindi } = useLanguage();
  const t = getTranslations(language);

  const navLinks = [
    { label: t.nav.demands, id: "charter" },
    { label: t.nav.appeals, id: "appeals" },
    { label: t.nav.voices, id: "voices" },
    { label: t.nav.participate, id: "participate" },
    { label: t.nav.coalition, id: "coalition" },
    { label: t.nav.about, id: "about" },
  ];

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add("scroll-locked");
    } else {
      document.body.classList.remove("scroll-locked");
    }
    return () => {
      document.body.classList.remove("scroll-locked");
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (!element) return;
    const yOffset = -72;
    const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#F4F1EA] border-b border-[#E2DDD3]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-15 flex items-center justify-between gap-3">
          {/* Masthead */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 sm:gap-2.5 text-left min-w-0 focus:outline-none cursor-pointer"
            aria-label={`${t.brand.title} — Scroll to top`}
          >
            <TopographicHairlineMark />
            <span className="font-display font-bold tracking-tight text-[#181E1A] truncate text-base sm:text-lg md:text-xl lg:text-2xl">
              {t.brand.title}
            </span>
          </button>

          {/* Desktop Anchor Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Primary sections">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-xs font-medium text-[#181E1A]/75 hover:text-[#C2411D] transition-colors whitespace-nowrap focus:outline-none cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop Dual CTAs & Language Switcher */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <LanguageToggle />
            <button
              onClick={() => scrollToSection("appeals")}
              className="px-4 py-2 bg-[#C2411D] hover:bg-[#A63515] text-[#F4F1EA] text-xs font-medium inline-flex items-center gap-1.5 transition-colors rounded-lg whitespace-nowrap shadow-xs cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>{isHindi ? t.nav.sendAppeal : (settings?.navbarAppealCtaLabel || t.nav.sendAppeal)}</span>
            </button>
            <button
              onClick={() => scrollToSection("participate")}
              className="px-4 py-2 bg-[#1C4532] hover:bg-[#143324] text-[#F4F1EA] text-xs font-medium inline-flex items-center gap-1.5 transition-colors rounded-lg whitespace-nowrap shadow-xs cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{isHindi ? t.nav.sendClip : (settings?.navbarClipCtaLabel || t.nav.sendClip)}</span>
            </button>
          </div>

          {/* Mobile Actions: Compact CTAs (hidden < sm) + Hamburger */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <button
              onClick={() => scrollToSection("appeals")}
              className="hidden sm:inline-flex px-2.5 py-1.5 bg-[#C2411D] hover:bg-[#A63515] text-[#F4F1EA] text-[11px] font-medium rounded-md whitespace-nowrap cursor-pointer"
            >
              {isHindi ? "अपील" : "Appeal"}
            </button>
            <button
              onClick={() => scrollToSection("participate")}
              className="hidden sm:inline-flex px-2.5 py-1.5 bg-[#1C4532] hover:bg-[#143324] text-[#F4F1EA] text-[11px] font-medium rounded-md whitespace-nowrap cursor-pointer"
            >
              {isHindi ? "10 से. वीडियो" : "10s Clip"}
            </button>
            <button
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="w-9 h-9 border border-[#E2DDD3] bg-white/60 text-[#181E1A] flex items-center justify-center rounded-lg shrink-0 cursor-pointer"
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Full-Screen Warm Dark Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#181E1A] text-[#F4F1EA] flex flex-col justify-between p-6 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.menuLabel}
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <TopographicHairlineMark light />
                <span className="font-display font-semibold text-2xl text-[#F4F1EA]">
                  {t.brand.title}
                </span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-9 h-9 border border-white/20 flex items-center justify-center text-[#F4F1EA] rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                aria-label={t.nav.closeMenu}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Language Switcher in Mobile Drawer */}
            <div className="flex items-center justify-between px-1 py-1 bg-white/[0.04] rounded-lg border border-white/10">
              <span className="text-xs text-[#EAE5DA]/75 font-medium px-2">
                Language / भाषा
              </span>
              <LanguageToggle isDark />
            </div>

            <nav className="flex flex-col divide-y divide-white/10" aria-label="Mobile sections">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="flex items-center justify-between py-4 text-left group focus:outline-none cursor-pointer"
                >
                  <span className="font-display text-xl text-[#F4F1EA] group-hover:text-[#C2411D] transition-colors">
                    {link.label}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#EAE5DA]/50 group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </nav>
          </div>

          <div className="space-y-3 border-t border-white/10 pt-5">
            <button
              onClick={() => scrollToSection("appeals")}
              className="w-full py-3.5 bg-[#C2411D] hover:bg-[#A63515] text-[#F4F1EA] text-xs font-medium inline-flex items-center justify-center gap-2 rounded-lg transition-colors cursor-pointer shadow-xs"
            >
              <Mail className="w-4 h-4" />
              <span>{isHindi ? t.hero.appealCta : (settings?.heroAppealCtaLabel || t.hero.appealCta)}</span>
            </button>
            <button
              onClick={() => scrollToSection("participate")}
              className="w-full py-3.5 bg-[#1C4532] hover:bg-[#143324] text-[#F4F1EA] text-xs font-medium inline-flex items-center justify-center gap-2 rounded-lg transition-colors cursor-pointer shadow-xs"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{isHindi ? t.hero.clipCta : (settings?.heroClipCtaLabel || t.hero.clipCta)}</span>
            </button>
            <p className="text-[11px] text-[#EAE5DA]/60 text-center pt-1 font-normal">
              {isHindi ? t.nav.deadlineNote : (settings?.reportDeadlineNote || t.nav.deadlineNote)}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
