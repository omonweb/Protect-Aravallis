"use client";

import { useEffect, useRef, useState } from "react";
import { VideoSource } from "@/lib/cms/types";

interface VideoPlayerProps {
  source: VideoSource;
  isPlaying: boolean;
  isMuted?: boolean;
  onTimeUpdate?: (currentTime: number, duration: number) => void;
  onEnded?: () => void;
  className?: string;
}

export function VideoPlayer({
  source,
  isPlaying,
  isMuted = true,
  onTimeUpdate,
  onEnded,
  className = "",
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [errorForUrl, setErrorForUrl] = useState<string | null>(null);

  const videoUrl =
    source.provider === "sanity"
      ? source.url?.trim()
      : source.provider === "mux"
      ? (source.playbackId?.trim() ? `https://stream.mux.com/${source.playbackId.trim()}.m3u8` : "")
      : "";

  const hasPlaybackError = errorForUrl === videoUrl;

  // Sync play/pause with safe promise guarding
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoUrl) return;

    if (isPlaying) {
      try {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch((err: unknown) => {
            // Guard against AbortError when pause() is invoked while play() is pending
            if (err instanceof Error && err.name === "AbortError") {
              return;
            }
            console.warn("Video playback was prevented or interrupted:", err);
          });
        }
      } catch {
        // Sync catch
      }
    } else {
      try {
        video.pause();
      } catch {
        // ignore
      }
    }
  }, [isPlaying, videoUrl]);

  // Sync muted
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Clean teardown on unmount without triggering NotSupportedError
  useEffect(() => {
    const video = videoRef.current;
    return () => {
      if (video) {
        try {
          video.pause();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  // Show clean fallback if no valid non-empty URL exists
  if (!videoUrl) {
    return (
      <div className="w-full h-full min-h-[220px] bg-[#121311] border border-white/20 p-4 flex flex-col items-center justify-center text-center space-y-2 rounded-none">
        <p className="font-label text-xs text-[#C2411D]">Video Source Unavailable</p>
        <p className="text-xs text-[#EAE5DA]/75 max-w-xs">
          No valid video URL was found for this clip.
        </p>
      </div>
    );
  }

  // Show clean fallback if browser cannot decode video codec
  if (hasPlaybackError) {
    return (
      <div className="w-full h-full min-h-[220px] bg-[#121311] border border-white/20 p-4 flex flex-col items-center justify-center text-center space-y-2 rounded-none">
        <p className="font-label text-xs text-[#C2411D]">Video Playback Unavailable</p>
        <p className="text-xs text-[#EAE5DA]/75 max-w-xs">
          Your browser cannot decode this video format or codec.
        </p>
      </div>
    );
  }

  if (source.provider === "sanity" || source.provider === "mux") {
    return (
      <video
        ref={videoRef}
        src={videoUrl}
        muted={isMuted}
        playsInline
        preload="metadata"
        onError={() => setErrorForUrl(videoUrl)}
        onLoadedMetadata={(e) => {
          const target = e.currentTarget;
          if (
            target.duration &&
            !isNaN(target.duration) &&
            isFinite(target.duration) &&
            target.duration > 0
          ) {
            onTimeUpdate?.(target.currentTime, target.duration);
          }
        }}
        onDurationChange={(e) => {
          const target = e.currentTarget;
          if (
            target.duration &&
            !isNaN(target.duration) &&
            isFinite(target.duration) &&
            target.duration > 0
          ) {
            onTimeUpdate?.(target.currentTime, target.duration);
          }
        }}
        onTimeUpdate={(e) => {
          const target = e.currentTarget;
          onTimeUpdate?.(target.currentTime, target.duration || 10);
        }}
        onEnded={onEnded}
        className={`w-full h-full object-contain object-center ${className}`}
      />
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center bg-[#121311] text-[#F4F1EA] font-label text-xs">
      Unsupported video source provider.
    </div>
  );
}
