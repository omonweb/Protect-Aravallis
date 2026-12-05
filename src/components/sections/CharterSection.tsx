"use client";

import { Children, cloneElement, isValidElement, ReactNode, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import {
  getCharterItems,
  getCharterPreamble,
  getTranslations,
} from "@/lib/i18n/translations";

function capitalizeFirstChar(text: string): string {
  const match = text.match(/^(\s*)(\S)/);
  if (!match) return text;
  const [, leading, first] = match;
  return `${leading}${first.toLocaleUpperCase()}${text.slice(leading.length + first.length)}`;
}

function capitalizeFirstNode(node: ReactNode): ReactNode {
  let done = false;

  const visit = (current: ReactNode): ReactNode => {
    if (done || current === null || current === undefined || typeof current === "boolean") {
      return current;
    }
    if (typeof current === "string") {
      if (current.trim().length === 0) return current;
      done = true;
      return capitalizeFirstChar(current);
    }
    if (typeof current === "number") {
      done = true;
      return current;
    }
    if (Array.isArray(current)) {
      return current.map((child) => (done ? child : visit(child)));
    }
    if (isValidElement<{ children?: ReactNode }>(current)) {
      const nextChildren = Children.map(current.props.children, (child) =>
        done ? child : visit(child)
      );
      return cloneElement(current, undefined, nextChildren);
    }
    return current;
  };

  return visit(node);
}

const DEFAULT_PREAMBLE_COUNT = 6;

export function CharterSection() {
  const [openIds, setOpenIds] = useState<number[]>([]);
  const [showAllPreamble, setShowAllPreamble] = useState(false);
  const { language } = useLanguage();
  const t = getTranslations(language);

  const preamblePoints = getCharterPreamble(language);
  const charterItems = getCharterItems(language);

  const toggleItem = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="charter" className="w-full bg-[#F4F1EA] border-b border-[#E2DDD3] overflow-hidden">
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-8 sm:space-y-10">
        {/* Section Header & Subheading */}
        <div className="space-y-3 border-b border-[#E2DDD3] pb-6">
          <div className="font-label text-[11px] font-semibold tracking-wider text-[#C2411D] uppercase">
            {t.charter.eyebrow}
          </div>
          <h2 className="font-display font-semibold tracking-tight text-[#181E1A] text-3xl sm:text-4xl lg:text-[42px] leading-tight">
            {t.charter.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#181E1A]/80 leading-relaxed">
            {t.charter.subheading}
          </p>
          <p className="font-display text-sm sm:text-[15px] text-[#7A4B1E] bg-[#EAE5DA]/60 border border-[#E2DDD3] rounded-lg px-4 py-2.5 leading-relaxed">
            {t.charter.taglineStrip}
          </p>
        </div>

        {/* Compact Editorial Preamble Block */}
        <div className="bg-white border border-stone-200/80 rounded-xl p-5 sm:p-7 space-y-5 shadow-xs">
          <h3 className="font-display italic text-base sm:text-lg text-[#181E1A]">
            {t.charter.preambleLead}
          </h3>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4 text-[15px] leading-relaxed text-stone-700 font-normal">
            {(showAllPreamble
              ? preamblePoints
              : preamblePoints.slice(0, DEFAULT_PREAMBLE_COUNT)
            ).map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-2.5 border-b border-stone-100 pb-4"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#C2411D] shrink-0 mt-2.5"
                  aria-hidden="true"
                />
                <div className="min-w-0">{capitalizeFirstNode(item.content)}</div>
              </li>
            ))}
          </ul>

          {preamblePoints.length > DEFAULT_PREAMBLE_COUNT && (
            <div>
              <button
                type="button"
                onClick={() => setShowAllPreamble((prev) => !prev)}
                className="text-xs sm:text-[13px] font-medium text-stone-600 hover:text-[#C2411D] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                aria-expanded={showAllPreamble}
              >
                <span>
                  {showAllPreamble
                    ? t.charter.showFewerPoints
                    : t.charter.showAllPoints(preamblePoints.length)}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    showAllPreamble ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
          )}
        </div>

        {/* Group Petition Intro & 12 Charter Accordions */}
        <div className="space-y-4 pt-1">
          <p className="text-sm sm:text-base font-medium text-[#181E1A] leading-relaxed">
            {t.charter.petitionIntro}
          </p>

          {/* Individual Accordion Rows (Thin Hairline Dividers, Independent Expansion) */}
          <div className="divide-y divide-[#E2DDD3] border-y border-[#E2DDD3]">
            {charterItems.map((item) => {
              const isOpen = openIds.includes(item.id);
              return (
                <div key={item.id} className="transition-colors">
                  <button
                    onClick={() => toggleItem(item.id)}
                    className="w-full text-left py-4 sm:py-5 flex items-start sm:items-center justify-between gap-4 group focus:outline-none cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-start sm:items-baseline gap-3.5 min-w-0 pr-2">
                      <span className="font-mono text-xs sm:text-sm font-semibold text-[#C2411D] shrink-0 mt-0.5 sm:mt-0 tracking-wider">
                        {String(item.id).padStart(2, "0")}
                      </span>
                      <span className="font-display font-medium text-base sm:text-[17px] text-[#181E1A] group-hover:text-[#C2411D] transition-colors leading-snug">
                        {item.title}
                      </span>
                    </div>
                    <span
                      className={`w-6 h-6 flex items-center justify-center text-[#181E1A]/50 group-hover:text-[#181E1A] transition-transform duration-200 shrink-0 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-5 pt-1 pl-8 sm:pl-9 max-w-prose text-xs sm:text-[14px] text-[#2A2E2B] leading-relaxed space-y-3.5">
                      {item.body && <p>{item.body}</p>}

                      {item.introParagraphs && item.introParagraphs.length > 0 && (
                        <div className="space-y-3">
                          {item.introParagraphs.map((para, pIdx) => (
                            <p key={pIdx}>{para}</p>
                          ))}
                        </div>
                      )}

                      {item.subLead && (
                        <p className="font-medium text-[#181E1A]">{item.subLead}</p>
                      )}

                      {item.subBullets && item.subBullets.length > 0 && (
                        <ul className="space-y-2 pl-4 list-disc marker:text-[#C2411D]">
                          {item.subBullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="leading-relaxed">
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      )}

                      {item.paragraphs && item.paragraphs.length > 0 && (
                        <div className="space-y-3">
                          {item.paragraphs.map((para, pIdx) => (
                            <p key={pIdx}>{para}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <p className="pt-2 text-xs sm:text-sm italic text-[#181E1A]/75 leading-relaxed">
            {t.charter.closingSignoff}
          </p>
        </div>
      </div>
    </section>
  );
}
