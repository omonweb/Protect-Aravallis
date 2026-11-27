"use client";

import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class VideoErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn("Video playback error caught by boundary:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <div className="w-full h-full min-h-[220px] bg-[#121311] border border-white/20 p-4 flex flex-col items-center justify-center text-center space-y-2 rounded-none">
          <p className="font-label text-xs text-[#C2411D]">Video Playback Unavailable</p>
          <p className="text-xs text-[#EAE5DA]/75 max-w-xs">
            The video clip could not be loaded at this time.
          </p>
          <button
            onClick={() => this.setState({ hasError: false })}
            className="px-3 py-1.5 bg-[#F4F1EA] text-[#121311] font-label text-[10px] rounded-none hover:bg-white transition-colors"
          >
            Retry Playback
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
