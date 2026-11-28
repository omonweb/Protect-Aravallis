"use client";

import { ArrowUpRight } from "lucide-react";
import { PartnerNgo, SiteSettings } from "@/lib/cms/types";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { getTranslations } from "@/lib/i18n/translations";

interface CoalitionSectionProps {
  ngos: PartnerNgo[];
  settings?: SiteSettings;
}

export function CoalitionSection({ ngos, settings }: CoalitionSectionProps) {
  const { language, isHindi } = useLanguage();
  const t = getTranslations(language);

  const heading = isHindi
    ? t.coalition.heading
    : (settings?.coalitionHeading?.trim() || t.coalition.heading);

  return (
    <section id="coalition" className="w-full bg-[#EAE5DA] border-b border-[#E2DDD3] overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-14 space-y-6 sm:space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E2DDD3] pb-5">
          <div>
            <h2 className="font-display font-semibold tracking-tight text-[#181E1A] text-2xl sm:text-3xl lg:text-4xl">
              {heading}
            </h2>
          </div>
          {ngos.length > 0 && (
            <div className="text-xs text-[#181E1A]/65 font-medium">
              {t.coalition.countLabel(ngos.length)}
            </div>
          )}
        </div>

        {ngos.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
            {ngos.map((org) => {
              const isLink = Boolean(org.url);
              const Component = isLink ? "a" : "div";
              const props = isLink
                ? {
                    href: org.url,
                    target: "_blank",
                    rel: "noopener noreferrer",
                  }
                : {};

              return (
                <Component
                  key={org.name}
                  {...props}
                  className="group flex items-center justify-between gap-2 px-3 py-2.5 bg-[#F7F4EE]/60 hover:bg-white border border-[#E2DDD3] hover:border-[#181E1A]/30 transition-all rounded-lg focus:outline-none min-w-0"
                >
                  <span className="text-xs sm:text-sm font-medium text-[#181E1A] group-hover:text-[#C2411D] transition-colors truncate">
                    {org.name}
                  </span>
                  {isLink && (
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#181E1A]/40 group-hover:text-[#C2411D] shrink-0 transition-colors" />
                  )}
                </Component>
              );
            })}
          </div>
        ) : (
          <p className="text-xs sm:text-sm text-[#181E1A]/65 font-medium">
            {t.coalition.emptyNote}
          </p>
        )}
      </div>
    </section>
  );
}
