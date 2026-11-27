"use client";

import { useEffect } from "react";

interface ToastProps {
  message: string | null;
  onClose: () => void;
  duration?: number;
}

export function Toast({ message, onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [message, onClose, duration]);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 max-w-sm bg-[#181E1A] text-[#F4F1EA] border border-white/20 px-4 py-3 shadow-2xl flex items-center justify-between gap-3 rounded-lg animate-in fade-in slide-in-from-bottom-2 duration-200"
    >
      <span className="text-xs font-medium">{message}</span>
      <button
        onClick={onClose}
        className="text-[#EAE5DA]/70 hover:text-white text-xs ml-2 rounded-md"
        aria-label="Dismiss notification"
      >
        ✕
      </button>
    </div>
  );
}
