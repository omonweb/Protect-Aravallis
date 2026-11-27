"use client";

import { useState } from "react";
import { ZoomIn } from "lucide-react";
import { CitizenAppealItem } from "@/lib/cms/types";

interface AppealSnapshotCardProps {
  appeal: CitizenAppealItem;
  onClick: () => void;
  compact?: boolean;
}

export function AppealSnapshotCard({
  appeal,
  onClick,
  compact = false,
}: AppealSnapshotCardProps) {
  const [imgError, setImgError] = useState(false);
  const imageUrl = appeal.snapshotImageUrl?.trim();
  const hasImage = Boolean(imageUrl && !imgError);

  return (
    <button
      onClick={onClick}
      className="group w-full min-w-0 text-left focus:outline-none flex flex-col rounded-lg cursor-pointer"
      aria-label={`Inspect redacted appeal letter by ${appeal.senderName}`}
    >
      {/* 3:4 Appeal Document Frame */}
      <div className="relative w-full aspect-[3/4] bg-[#181E1A] border border-[#E2DDD3] transition-transform duration-150 group-hover:-translate-y-0.5 flex flex-col overflow-hidden rounded-lg shadow-xs">
        {hasImage ? (
          <div className="relative w-full h-full bg-[#181E1A] flex items-center justify-center overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt={`Redacted email appeal snapshot from ${appeal.senderName}`}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top"
            />
            {/* Hover hint */}
            <div className="absolute inset-0 bg-[#181E1A]/0 group-hover:bg-[#181E1A]/20 transition-colors flex items-end justify-end p-2 pointer-events-none">
              <span className="inline-flex items-center gap-1 bg-[#181E1A]/90 text-[#F4F1EA] px-2 py-0.5 text-[10px] font-medium rounded-md border border-white/20 shadow-xs">
                <ZoomIn className="w-3 h-3 text-[#C2411D]" />
                Inspect
              </span>
            </div>
          </div>
        ) : (
          /* Placeholder fallback when no uploaded snapshot image exists */
          <div className="w-full h-full bg-[#F4F1EA] p-4 flex flex-col justify-between text-[#181E1A] rounded-lg">
            <div className="space-y-1">
              <span className="text-[10px] text-[#C2411D] font-semibold">
                {appeal.refCode}
              </span>
              <div className="font-semibold text-xs line-clamp-2">
                {appeal.subject || "Citizen Appeal to HPC"}
              </div>
            </div>
            <p className="text-[11px] text-[#181E1A]/75 line-clamp-5">
              {appeal.snippet || appeal.excerpt || "No snapshot image provided."}
            </p>
            <div className="pt-2 border-t border-[#E2DDD3] flex items-center justify-between text-[10px] text-[#181E1A]/60">
              <span className="truncate">{appeal.senderName}</span>
              <span className="inline-flex items-center gap-0.5 text-[#C2411D] shrink-0 font-medium">
                <ZoomIn className="w-3 h-3" />
                View
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Card Footer Outside Snapshot */}
      <div className="pt-2 pb-2 border-b border-[#E2DDD3] space-y-0.5">
        <div className="flex items-baseline justify-between gap-1.5">
          <span
            className={`font-semibold text-[#181E1A] group-hover:text-[#C2411D] transition-colors truncate ${
              compact ? "text-xs" : "text-sm"
            }`}
          >
            {appeal.senderName}
          </span>
          {!compact && (
            <span className="text-[10px] text-[#181E1A]/60 shrink-0 font-medium">
              {appeal.shortDate}
            </span>
          )}
        </div>
        <div
          className={`text-[#181E1A]/70 truncate font-normal ${
            compact ? "text-[10px]" : "text-[11px]"
          }`}
        >
          {appeal.city}
          {compact ? ` · ${appeal.shortDate}` : ""}
        </div>
      </div>
    </button>
  );
}
