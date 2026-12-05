"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { CitizenVideoItem, DemoVideoItem } from "@/lib/cms/types";

interface VideoPreviewCardProps {
  video: CitizenVideoItem | DemoVideoItem;
  onClick: () => void;
  compact?: boolean;
}

function formatDuration(seconds: number): string {
  if (!seconds || isNaN(seconds) || !isFinite(seconds) || seconds <= 0) return "00:10";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function VideoPreviewCard({
  video,
  onClick,
  compact = false,
}: VideoPreviewCardProps) {
  const [videoError, setVideoError] = useState(false);
  const [duration, setDuration] = useState<number>(video.duration || 10);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const isDemo = "demoIndex" in video;
  const videoUrl =
    video.videoSource.provider === "sanity"
      ? video.videoSource.url?.trim() || ""
      : video.videoSource.provider === "mux"
      ? (video.videoSource.playbackId?.trim()
          ? `https://stream.mux.com/${video.videoSource.playbackId.trim()}.m3u8`
          : "")
      : "";

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !videoUrl) return;

    const handleLoaded = () => {
      if (el.duration && !isNaN(el.duration) && isFinite(el.duration) && el.duration > 0) {
        setDuration(Math.round(el.duration));
      }
      if (el.currentTime === 0) {
        try {
          el.currentTime = 0.1;
        } catch {
          // ignore
        }
      }
    };

    if (el.readyState >= 1) {
      handleLoaded();
    }

    el.addEventListener("loadedmetadata", handleLoaded);
    el.addEventListener("loadeddata", handleLoaded);
    el.addEventListener("durationchange", handleLoaded);
    el.addEventListener("canplay", handleLoaded);

    return () => {
      el.removeEventListener("loadedmetadata", handleLoaded);
      el.removeEventListener("loadeddata", handleLoaded);
      el.removeEventListener("durationchange", handleLoaded);
      el.removeEventListener("canplay", handleLoaded);
    };
  }, [videoUrl]);

  return (
    <button
      onClick={onClick}
      className="group w-full min-w-0 text-left focus:outline-none flex flex-col rounded-lg cursor-pointer"
      aria-label={`Play ${Math.round(duration)}-second clip by ${
        isDemo ? (video as DemoVideoItem).title : (video as CitizenVideoItem).contributorName
      }`}
    >
      {/* 3:4 Frame (Matches Sample Poster Card Standard) */}
      <div
        className="relative w-full aspect-[3/4] overflow-hidden bg-[#181E1A] border border-[#E2DDD3] rounded-lg shadow-xs"
        style={{
          background: `linear-gradient(180deg, ${video.fallbackTone[0]} 0%, ${video.fallbackTone[1]} 100%)`,
        }}
      >
        {/* First-frame video preview via HTML5 video */}
        {videoUrl && !videoError && (
          <video
            ref={videoRef}
            src={videoUrl.includes("#") ? videoUrl : `${videoUrl}#t=0.1`}
            preload="auto"
            muted
            playsInline
            onLoadedMetadata={(e) => {
              const el = e.currentTarget;
              if (el.duration && !isNaN(el.duration) && isFinite(el.duration) && el.duration > 0) {
                setDuration(Math.round(el.duration));
              }
              if (el.currentTime === 0) {
                try {
                  el.currentTime = 0.1;
                } catch {
                  // ignore
                }
              }
            }}
            onDurationChange={(e) => {
              const el = e.currentTarget;
              if (el.duration && !isNaN(el.duration) && isFinite(el.duration) && el.duration > 0) {
                setDuration(Math.round(el.duration));
              }
            }}
            onLoadedData={(e) => {
              const el = e.currentTarget;
              if (el.currentTime === 0) {
                try {
                  el.currentTime = 0.1;
                } catch {
                  // ignore
                }
              }
            }}
            onError={() => setVideoError(true)}
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}

        {/* Fallback topographic backdrop if video error or missing URL */}
        {(videoError || !videoUrl) && (
          <svg
            viewBox="0 0 270 480"
            className="absolute inset-0 w-full h-full opacity-25"
            aria-hidden="true"
          >
            <path
              d="M0 300 L70 245 L145 275 L215 220 L270 255 L270 480 L0 480 Z"
              fill="#0A0B0A"
            />
            <path
              d="M0 240 Q 135 190, 270 235"
              stroke="#F4F1EA"
              strokeWidth="1"
              fill="none"
            />
          </svg>
        )}

        {/* Top Tag & Dynamic Duration */}
        <div className="absolute top-2 inset-x-2 sm:top-2.5 sm:inset-x-2.5 flex items-center justify-between pointer-events-none z-10">
          {isDemo ? (
            <span className="px-1.5 sm:px-2 py-0.5 bg-[#C2411D] text-[#F4F1EA] text-[9.5px] sm:text-[10px] font-semibold rounded-md shadow-xs">
              {(video as DemoVideoItem).demoIndex}
            </span>
          ) : (video as CitizenVideoItem).regionName ? (
            <span className="px-1.5 sm:px-2 py-0.5 bg-[#181E1A]/85 text-[#EAE5DA] text-[9px] sm:text-[10px] rounded-md border border-white/15 font-medium shadow-xs">
              {(video as CitizenVideoItem).regionName}
            </span>
          ) : (
            <span />
          )}
          <span className="px-1.5 sm:px-2 py-0.5 bg-[#181E1A]/85 text-[#F4F1EA] text-[9px] sm:text-[10px] rounded-md border border-white/15 font-medium shadow-xs">
            {formatDuration(duration)}
          </span>
        </div>

        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <span
            className={`${
              compact ? "w-8 h-8 sm:w-10 sm:h-10" : "w-10 h-10 sm:w-11 sm:h-11"
            } bg-[#F4F1EA]/95 text-[#181E1A] border border-[#181E1A]/20 rounded-full shadow-md flex items-center justify-center transition-all duration-150 group-hover:scale-105 group-hover:bg-[#C2411D] group-hover:text-[#F4F1EA] group-hover:border-[#C2411D]`}
          >
            <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current ml-0.5" />
          </span>
        </div>
      </div>

      {/* Footer Text */}
      <div className="pt-2 pb-1.5 border-b border-[#E2DDD3] space-y-0.5">
        <div className="text-xs font-semibold text-[#181E1A] group-hover:text-[#C2411D] transition-colors truncate">
          {isDemo ? (video as DemoVideoItem).title : (video as CitizenVideoItem).contributorName}
        </div>
        <div className="text-[10px] sm:text-[11px] text-[#181E1A]/65 truncate">
          {isDemo ? (video as DemoVideoItem).framingTip : (video as CitizenVideoItem).city}
        </div>
      </div>
    </button>
  );
}
