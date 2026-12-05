"use client";

import { useEffect, useState } from "react";
import {
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { CitizenVideoItem, DemoVideoItem } from "@/lib/cms/types";
import { VideoErrorBoundary } from "./VideoErrorBoundary";
import { VideoPlayer } from "./VideoPlayer";

interface VideoLightboxModalProps {
  video: CitizenVideoItem | DemoVideoItem | null;
  onClose: () => void;
}

function formatDuration(seconds: number): string {
  if (!seconds || isNaN(seconds) || !isFinite(seconds) || seconds <= 0) return "00:10";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function VideoLightboxModal({ video, onClose }: VideoLightboxModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(video?.duration || 10);

  // Scroll lock
  useEffect(() => {
    if (video) {
      document.body.classList.add("scroll-locked");
    } else {
      document.body.classList.remove("scroll-locked");
    }
    return () => {
      document.body.classList.remove("scroll-locked");
    };
  }, [video]);

  // Escape to close
  useEffect(() => {
    if (!video) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [video, onClose]);

  if (!video) return null;

  const isDemo = "demoIndex" in video;
  const isFinished = elapsed >= duration - 0.2;
  const progress = duration > 0 ? Math.min(100, (elapsed / duration) * 100) : 0;
  const formattedElapsed = `00:${String(Math.floor(elapsed)).padStart(2, "0")}`;

  const videoUrl =
    video.videoSource.provider === "sanity"
      ? video.videoSource.url?.trim() || ""
      : video.videoSource.provider === "mux"
      ? (video.videoSource.playbackId?.trim()
          ? `https://stream.mux.com/${video.videoSource.playbackId.trim()}.m3u8`
          : "")
      : "";

  const togglePlay = () => {
    if (isFinished) {
      setElapsed(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((p) => !p);
    }
  };

  const title = isDemo
    ? (video as DemoVideoItem).title
    : (video as CitizenVideoItem).contributorName;

  const quoteText = isDemo
    ? (video as DemoVideoItem).framingTip
    : (video as CitizenVideoItem).quote;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B0C0B]/95 flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Playing ${Math.round(duration)}-second video: ${title}`}
    >
      <div
        className="w-full max-w-[360px] flex flex-col gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/15 pb-2 text-[#F4F1EA]">
          <div className="min-w-0 pr-3">
            <div className="text-[10.5px] font-semibold text-[#C2411D] tracking-wide">
              {isDemo
                ? `${(video as DemoVideoItem).demoIndex} · Framing Guide`
                : "Geotagged Record"}
            </div>
            <div className="text-sm font-semibold truncate">{title}</div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 border border-white/20 hover:border-[#C2411D] hover:bg-[#C2411D] text-[#F4F1EA] flex items-center justify-center transition-colors shrink-0 rounded-lg cursor-pointer"
            aria-label="Close video player"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Native Aspect Ratio Video Player Container */}
        <div className="relative w-full min-h-[280px] max-h-[68vh] bg-[#181E1A] border border-white/20 overflow-hidden rounded-xl shadow-2xl flex items-center justify-center">
          {videoUrl ? (
            <VideoErrorBoundary>
              <VideoPlayer
                source={video.videoSource}
                isPlaying={isPlaying}
                isMuted={isMuted}
                className="max-h-[68vh] w-full h-auto"
                onTimeUpdate={(current, total) => {
                  setElapsed(current);
                  if (total > 0 && !isNaN(total) && isFinite(total)) {
                    setDuration(total);
                  }
                }}
                onEnded={() => {
                  setIsPlaying(false);
                  setElapsed(duration);
                }}
              />
            </VideoErrorBoundary>
          ) : (
            <div className="w-full h-full min-h-[220px] bg-[#181E1A] p-4 flex flex-col items-center justify-center text-center space-y-2 rounded-xl">
              <p className="text-xs font-semibold text-[#C2411D]">Video Source Unavailable</p>
              <p className="text-xs text-[#EAE5DA]/75 max-w-xs">
                No valid video stream or file URL was found for this clip.
              </p>
            </div>
          )}

          {/* Big Play/Pause/Replay Overlay Button */}
          {videoUrl && (
            <button
              onClick={togglePlay}
              className="absolute inset-0 flex items-center justify-center group focus:outline-none"
              aria-label={isPlaying ? "Pause video" : "Play video"}
            >
              <span
                className={`w-14 h-14 bg-[#F4F1EA] text-[#181E1A] border border-[#181E1A]/20 flex items-center justify-center transition-all duration-150 rounded-full shadow-lg ${
                  isPlaying ? "opacity-0 group-hover:opacity-90" : "opacity-100"
                }`}
              >
                {isFinished ? (
                  <RotateCcw className="w-5 h-5" />
                ) : isPlaying ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                )}
              </span>
            </button>
          )}

          {/* Bottom Transport Bar */}
          {videoUrl && (
            <div className="absolute inset-x-0 bottom-0 bg-[#181E1A]/95 border-t border-white/15 px-3 py-2.5">
              <div className="w-full h-1 bg-white/20 mb-2 overflow-hidden rounded-full">
                <div
                  className="h-full bg-[#C2411D] transition-all duration-100 ease-linear rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[#F4F1EA]">
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className="hover:text-[#C2411D] transition-colors focus:outline-none cursor-pointer"
                    aria-label={isPlaying ? "Pause" : "Play"}
                  >
                    {isFinished ? (
                      <RotateCcw className="w-4 h-4" />
                    ) : isPlaying ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4 fill-current" />
                    )}
                  </button>
                  <span className="text-[11px] font-medium text-[#EAE5DA]">
                    {formattedElapsed} / {formatDuration(duration)}
                  </span>
                </div>
                <button
                  onClick={() => setIsMuted((m) => !m)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#EAE5DA] hover:text-white transition-colors focus:outline-none cursor-pointer"
                  aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4 text-white/60" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                  <span>{isMuted ? "Muted" : "Audio"}</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Statement quote - only rendered when quote is explicitly non-empty */}
        {quoteText && quoteText.trim().length > 0 && (
          <div className="border-l-2 border-[#C2411D] pl-3 py-0.5 text-xs text-[#EAE5DA] leading-relaxed">
            <span className="font-semibold text-white">{title}</span> — “{quoteText.trim()}”
          </div>
        )}
      </div>
    </div>
  );
}
