"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search, Users, X } from "lucide-react";
import { SupporterDirectoryData } from "@/lib/cms/types";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { getTranslations } from "@/lib/i18n/translations";

const MOBILE_PAGE_SIZE = 10;
const DESKTOP_PAGE_SIZE = 18;
const DEFAULT_ENGLISH_TITLE = "Citizens Supporting the Aravallis";

interface SupporterDirectorySectionProps {
  directory: SupporterDirectoryData;
}

export function SupporterDirectorySection({
  directory,
}: SupporterDirectorySectionProps) {
  const { language, isHindi } = useLanguage();
  const t = getTranslations(language);

  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(DESKTOP_PAGE_SIZE);

  const rawTitle = directory.title?.trim();
  const sectionTitle = isHindi
    ? !rawTitle || rawTitle === DEFAULT_ENGLISH_TITLE
      ? t.supporters.defaultTitle
      : rawTitle
    : rawTitle || t.supporters.defaultTitle;

  const normalizedQuery = searchQuery.trim().replace(/\s+/g, " ").toLowerCase();

  const filteredSupporters = useMemo(() => {
    if (!normalizedQuery) return directory.supporters;
    const serialQuery = normalizedQuery.replace(/^#/, "").replace(/\.$/, "");
    return directory.supporters.filter((row) => {
      if (row.name.toLowerCase().includes(normalizedQuery)) return true;
      if (row.maskedEmail.toLowerCase().includes(normalizedQuery)) return true;
      const serialStr = String(row.serialNo);
      return (
        serialStr.includes(normalizedQuery) ||
        (/^\d+$/.test(serialQuery) && serialStr === serialQuery)
      );
    });
  }, [directory.supporters, normalizedQuery]);

  const totalFiltered = filteredSupporters.length;

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 640px)");
    const syncPageSize = (matches: boolean) => {
      const nextSize = matches ? DESKTOP_PAGE_SIZE : MOBILE_PAGE_SIZE;
      setPageSize(nextSize);
      const nextTotalPages = Math.max(1, Math.ceil(totalFiltered / nextSize));
      setCurrentPage((prev) => Math.min(prev, nextTotalPages));
    };

    syncPageSize(mql.matches);

    const handleMediaChange = (event: MediaQueryListEvent) => {
      syncPageSize(event.matches);
    };

    mql.addEventListener("change", handleMediaChange);
    return () => mql.removeEventListener("change", handleMediaChange);
  }, [totalFiltered]);

  const totalPages = Math.max(1, Math.ceil(totalFiltered / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalFiltered);
  const pageRows = filteredSupporters.slice(startIndex, endIndex);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  return (
    <div id="supporters" className="pt-2 scroll-mt-24">
      {/* Unified Header Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-[#181E1A]">
              {sectionTitle}
            </h3>
            {(directory.totalCount > 0 || directory.lastUpdatedNote) && (
              <div className="inline-flex flex-wrap items-center gap-2">
                {directory.totalCount > 0 && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#1C4532] text-white text-xs font-medium rounded-full tabular-nums">
                    <Users
                      className="w-3.5 h-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{t.supporters.countBadge(directory.totalCount)}</span>
                  </span>
                )}
                {directory.lastUpdatedNote && (
                  <span className="text-xs font-medium text-[#181E1A]/60">
                    {directory.lastUpdatedNote}
                  </span>
                )}
              </div>
            )}
          </div>
          <p className="text-xs sm:text-[13px] text-[#181E1A]/65 leading-relaxed">
            {t.supporters.subheading}
          </p>
        </div>

        {directory.supporters.length > 0 && (
          <div className="relative w-full sm:w-80 shrink-0">
            <Search
              className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={t.supporters.searchPlaceholder}
              aria-label={t.supporters.searchAriaLabel}
              className="w-full pl-9 pr-8 py-2 bg-white border border-stone-200/90 focus:border-[#1C4532] focus:ring-2 focus:ring-[#1C4532]/20 focus:outline-none rounded-lg text-sm text-[#181E1A] placeholder:text-stone-400 shadow-xs transition-colors [&::-webkit-search-cancel-button]:hidden"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange("")}
                aria-label={t.supporters.clearSearch}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-700 rounded transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Signatory Roll Body */}
      {directory.supporters.length === 0 ? (
        <div className="border border-dashed border-[#E2DDD3] bg-[#EAE5DA]/45 rounded-xl px-5 py-8 text-center">
          <p className="text-xs sm:text-sm text-[#181E1A]/65 font-medium">
            {t.supporters.emptyNoData}
          </p>
        </div>
      ) : filteredSupporters.length === 0 ? (
        <div className="border border-dashed border-[#E2DDD3] bg-[#EAE5DA]/45 rounded-xl px-5 py-8 text-center">
          <p className="text-xs sm:text-sm text-[#181E1A]/65 font-medium">
            {t.supporters.emptyNoMatches(searchQuery.trim())}
          </p>
        </div>
      ) : (
        <div className="bg-white border border-stone-200/80 rounded-xl shadow-xs overflow-hidden">
          <div className="overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 -mr-px -mb-px">
              {pageRows.map((item, idx) => (
                <div
                  key={`${item.serialNo}-${idx}`}
                  className="px-4 py-2.5 sm:px-5 sm:py-3.5 border-r border-b border-stone-100 hover:bg-stone-50/70 transition-colors flex items-start gap-2"
                >
                  <span className="text-xs font-medium text-stone-400 w-8 shrink-0 pt-0.5 tabular-nums">
                    {item.serialNo}.
                  </span>
                  <div className="min-w-0 flex-1">
                    {item.name ? (
                      <>
                        <div className="text-sm sm:text-[15px] font-medium text-stone-900 leading-snug break-words">
                          {item.name}
                        </div>
                        <div
                          className="text-xs text-stone-500 mt-0.5 truncate"
                          title={item.maskedEmail}
                        >
                          {item.maskedEmail}
                        </div>
                      </>
                    ) : (
                      <div
                        className="text-sm sm:text-[15px] font-medium text-stone-900 truncate"
                        title={item.maskedEmail}
                      >
                        {item.maskedEmail}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Integrated Pagination Footer */}
          {totalPages > 1 && (
            <div className="bg-stone-50/60 border-t border-stone-200/70 px-5 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-stone-600 font-medium tabular-nums">
                {t.supporters.showingRange(
                  startIndex + 1,
                  endIndex,
                  totalFiltered
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentPage(Math.max(1, safePage - 1))}
                  disabled={safePage <= 1}
                  className="inline-flex items-center gap-1 px-3 py-1.5 border border-stone-200 bg-white hover:bg-stone-900 hover:text-stone-50 hover:border-stone-900 disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-stone-900 disabled:hover:border-stone-200 text-stone-900 text-xs font-medium rounded-lg transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.supporters.previousPage}</span>
                </button>

                <span className="text-xs font-medium text-stone-600 px-1.5 tabular-nums">
                  {t.supporters.pageIndicator(safePage, totalPages)}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage(Math.min(totalPages, safePage + 1))
                  }
                  disabled={safePage >= totalPages}
                  className="inline-flex items-center gap-1 px-3 py-1.5 border border-stone-200 bg-white hover:bg-stone-900 hover:text-stone-50 hover:border-stone-900 disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-stone-900 disabled:hover:border-stone-200 text-stone-900 text-xs font-medium rounded-lg transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>{t.supporters.nextPage}</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
