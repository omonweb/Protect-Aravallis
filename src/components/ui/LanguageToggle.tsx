"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

interface LanguageToggleProps {
  isDark?: boolean;
  className?: string;
}

export function LanguageToggle({ isDark = false, className = "" }: LanguageToggleProps) {
  const { language, setLanguage } = useLanguage();

  if (isDark) {
    return (
      <div
        className={`inline-flex items-center rounded-lg border border-white/20 bg-white/5 p-0.5 text-xs font-medium ${className}`}
        role="group"
        aria-label="Language selection"
      >
        <button
          type="button"
          onClick={() => setLanguage("en")}
          aria-pressed={language === "en"}
          className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer text-xs font-semibold ${
            language === "en"
              ? "bg-[#C2411D] text-[#F4F1EA] shadow-xs"
              : "text-[#F4F1EA]/70 hover:text-[#F4F1EA]"
          }`}
        >
          EN
        </button>
        <button
          type="button"
          onClick={() => setLanguage("hi")}
          aria-pressed={language === "hi"}
          className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer text-xs font-semibold ${
            language === "hi"
              ? "bg-[#C2411D] text-[#F4F1EA] shadow-xs"
              : "text-[#F4F1EA]/70 hover:text-[#F4F1EA]"
          }`}
        >
          हिंदी
        </button>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center rounded-lg border border-[#E2DDD3] bg-[#EAE5DA]/70 p-0.5 text-xs font-medium ${className}`}
      role="group"
      aria-label="Language selection"
    >
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer text-xs ${
          language === "en"
            ? "bg-[#181E1A] text-[#F4F1EA] font-semibold shadow-xs"
            : "text-[#181E1A]/70 hover:text-[#181E1A]"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage("hi")}
        aria-pressed={language === "hi"}
        className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer text-xs ${
          language === "hi"
            ? "bg-[#181E1A] text-[#F4F1EA] font-semibold shadow-xs"
            : "text-[#181E1A]/70 hover:text-[#181E1A]"
        }`}
      >
        हिंदी
      </button>
    </div>
  );
}
