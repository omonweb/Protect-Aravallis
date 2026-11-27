"use client";

import { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

interface MockModeBannerProps {
  isMockMode: boolean;
}

export function MockModeBanner({ isMockMode }: MockModeBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (!isMockMode || dismissed) return null;

  return (
    <div className="w-full bg-[#1C4532] text-[#F4F1EA] border-b border-white/10 px-3 sm:px-4 py-2 text-xs flex items-center justify-between gap-2 sm:gap-3 sticky top-0 z-50 overflow-hidden">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
        <span className="px-1.5 py-0.5 bg-[#F4F1EA] text-[#1C4532] text-[10px] font-bold rounded-md shrink-0">
          MOCK MODE
        </span>
        <span className="text-[11px] leading-tight break-words font-medium">
          Running with local offline dataset. Connect Sanity CMS in{" "}
          <Link href="/studio" className="underline hover:text-white font-semibold">
            /studio
          </Link>
          .
        </span>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="w-5 h-5 flex items-center justify-center text-[#F4F1EA]/80 hover:text-white rounded-md shrink-0 cursor-pointer"
        aria-label="Dismiss Mock Mode notice"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
