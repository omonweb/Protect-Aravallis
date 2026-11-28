"use client";

import { useMemo, useState } from "react";
import { MessageCircle } from "lucide-react";
import { CitizenVideoItem, RegionItem, SiteSettings } from "@/lib/cms/types";
import { VideoPreviewCard } from "../video/VideoPreviewCard";
import { VideoLightboxModal } from "../video/VideoLightboxModal";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { getTranslations } from "@/lib/i18n/translations";

interface VoicesGallerySectionProps {
  settings?: SiteSettings;
  regions: RegionItem[];
  videos?: CitizenVideoItem[];
  featuredVideos?: CitizenVideoItem[];
  archiveVideos?: CitizenVideoItem[];
}

export function VoicesGallerySection({
  settings,
  regions,
  videos,
  featuredVideos,
  archiveVideos,
}: VoicesGallerySectionProps) {
  const { language, isHindi } = useLanguage();
  const t = getTranslations(language);

  // Unified video list, preserving newest-first order
  const allVideos = useMemo(() => {
    if (videos && videos.length > 0) return videos;
    return [...(featuredVideos || []), ...(archiveVideos || [])];
  }, [videos, featuredVideos, archiveVideos]);

  // State
  const [selectedRegionSlug, setSelectedRegionSlug] = useState<string>("all");
  const [visibleCount, setVisibleCount] = useState<number>(10);
  const [activeVideo, setActiveVideo] = useState<CitizenVideoItem | null>(null);

  // Derived filtered videos
  const filteredVideos = useMemo(() => {
    if (selectedRegionSlug === "all") return allVideos;
    return allVideos.filter(
      (item) => item.regionSlug.toLowerCase() === selectedRegionSlug.toLowerCase()
    );
  }, [selectedRegionSlug, allVideos]);

  const visibleVideos = filteredVideos.slice(0, visibleCount);
  const hasMore = visibleCount < filteredVideos.length;
  const remainingCount = filteredVideos.length - visibleVideos.length;

  const handleSelectRegion = (slug: string) => {
    setSelectedRegionSlug(slug);
    setVisibleCount(10);
  };

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + 10);
  };

  const scrollToParticipate = () => {
    const el = document.getElementById("participate");
    if (!el) return;
    const yOffset = -72;
    const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  };

  const selectedRegionName =
    selectedRegionSlug === "all"
      ? "All"
      : regions.find((r) => r.slug.toLowerCase() === selectedRegionSlug.toLowerCase())
          ?.name || selectedRegionSlug;

  return (
    <section id="voices" className="w-full bg-[#EAE5DA] border-b border-[#E2DDD3] overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-14 space-y-8 sm:space-y-10">
        {/* Header & Dynamic CMS Region Filter Tabs */}
        <div
          className={`space-y-5 border-b border-[#E2DDD3] ${
            regions.length > 0 ? "pb-0" : "pb-5"
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-display font-semibold tracking-tight text-[#181E1A] text-3xl sm:text-4xl lg:text-[46px] leading-tight">
                {isHindi ? t.voices.heading : (settings?.voicesHeading?.trim() || t.voices.heading)}
              </h2>
              <p className="text-xs sm:text-sm text-[#181E1A]/70 mt-2 max-w-2xl">
                {isHindi ? t.voices.subheading : (settings?.voicesSubheading?.trim() || t.voices.subheading)}
              </p>
            </div>
            {regions.length > 0 && (
              <div className="text-xs text-[#181E1A]/70 pb-1 font-medium">
                {t.voices.verifiedBadge(regions.length)}
              </div>
            )}
          </div>

          {/* Region Tabs */}
          {regions.length > 0 && (
            <div
              className="flex items-center gap-6 overflow-x-auto no-scrollbar max-w-full min-w-0"
              role="tablist"
              aria-label="Filter citizen voices by region"
            >
              <button
                onClick={() => handleSelectRegion("all")}
                role="tab"
                aria-selected={selectedRegionSlug === "all"}
                className={`shrink-0 pb-3 text-xs border-b-2 transition-colors -mb-[1px] focus:outline-none cursor-pointer ${
                  selectedRegionSlug === "all"
                    ? "border-[#C2411D] text-[#181E1A] font-semibold"
                    : "border-transparent text-[#181E1A]/60 hover:text-[#181E1A]"
                }`}
              >
                {t.voices.allRegion}
              </button>
              {regions.map((region) => {
                const isActive =
                  selectedRegionSlug.toLowerCase() === region.slug.toLowerCase();
                return (
                  <button
                    key={region.id}
                    onClick={() => handleSelectRegion(region.slug)}
                    role="tab"
                    aria-selected={isActive}
                    className={`shrink-0 pb-3 text-xs border-b-2 transition-colors -mb-[1px] focus:outline-none cursor-pointer ${
                      isActive
                        ? "border-[#C2411D] text-[#181E1A] font-semibold"
                        : "border-transparent text-[#181E1A]/60 hover:text-[#181E1A]"
                    }`}
                  >
                    {region.name}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Unified Showcase Controls / Counter */}
        {allVideos.length > 0 && (
          <div className="flex items-center justify-between border-b border-[#E2DDD3] pb-2.5">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-xs font-semibold text-[#181E1A]">
                Citizen Dispatches
              </span>
              <span className="text-[11px] text-[#181E1A]/65">
                Showing {visibleVideos.length} of {filteredVideos.length}
                {selectedRegionSlug !== "all"
                  ? ` (${selectedRegionName})`
                  : ""}
              </span>
            </div>
            {selectedRegionSlug !== "all" && (
              <button
                onClick={() => handleSelectRegion("all")}
                className="text-[11px] text-[#C2411D] hover:underline focus:outline-none cursor-pointer font-medium"
              >
                Reset Filter
              </button>
            )}
          </div>
        )}

        {/* Responsive Vertical-Video Grid */}
        {allVideos.length === 0 ? (
          <div className="py-14 sm:py-16 text-center border border-dashed border-[#E2DDD3] bg-[#F4F1EA]/55 rounded-xl px-6 space-y-4">
            <p className="text-sm text-[#181E1A]/80 max-w-md mx-auto leading-relaxed">
              {t.voices.noClipsDesc}
            </p>
            <div>
              <button
                onClick={scrollToParticipate}
                className="px-5 py-2.5 bg-[#1C4532] hover:bg-[#143324] text-[#F4F1EA] text-xs font-medium inline-flex items-center gap-2 transition-colors rounded-lg shadow-xs cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{t.nav.sendClip}</span>
              </button>
            </div>
          </div>
        ) : visibleVideos.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {visibleVideos.map((video) => (
              <VideoPreviewCard
                key={video.id}
                video={video}
                onClick={() => setActiveVideo(video)}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center border border-dashed border-[#E2DDD3] rounded-lg p-8 space-y-2">
            <p className="font-display text-sm font-semibold text-[#181E1A]">
              {t.voices.emptyTitle}
            </p>
            <p className="text-xs text-[#181E1A]/65">
              {t.voices.emptyDesc}
            </p>
            <button
              onClick={() => handleSelectRegion("all")}
              className="mt-3 px-4 py-2 border border-[#E2DDD3] bg-[#F4F1EA] text-[#181E1A] text-xs font-medium hover:bg-[#181E1A] hover:text-[#F4F1EA] transition-colors rounded-lg cursor-pointer"
            >
              {t.voices.allRegion}
            </button>
          </div>
        )}

        {/* "Show More" Button (reveals 10 more per click while visibleCount < filteredVideos.length) */}
        {hasMore && (
          <div className="pt-4 flex justify-center">
            <button
              onClick={handleShowMore}
              className="px-8 py-3 border border-[#E2DDD3] bg-white hover:bg-[#181E1A] hover:text-[#F4F1EA] text-[#181E1A] text-xs font-medium transition-colors rounded-lg shadow-xs cursor-pointer"
            >
              {t.voices.showMore(remainingCount)}
            </button>
          </div>
        )}
      </div>

      {/* Video Lightbox Modal */}
      {activeVideo && (
        <VideoLightboxModal
          key={activeVideo.id}
          video={activeVideo}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </section>
  );
}
