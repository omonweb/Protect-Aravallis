"use client";

import { useEffect } from "react";
import { ExternalLink, MessageCircle, X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { getTranslations } from "@/lib/i18n/translations";

interface WhatsAppQrModalProps {
  isOpen: boolean;
  onClose: () => void;
  whatsappUrl: string;
  formattedPhone: string;
  templateMessage: string;
}

export function WhatsAppQrModal({
  isOpen,
  onClose,
  whatsappUrl,
  formattedPhone,
  templateMessage,
}: WhatsAppQrModalProps) {
  const { language } = useLanguage();
  const t = getTranslations(language);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("scroll-locked");
    } else {
      document.body.classList.remove("scroll-locked");
    }
    return () => {
      document.body.classList.remove("scroll-locked");
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B0C0B]/90 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.participate.qrModalTitle}
    >
      <div
        className="w-full max-w-[420px] bg-[#F4F1EA] border border-[#E2DDD3] rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#E2DDD3] bg-[#EAE5DA]/60">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-lg bg-[#1C4532] text-[#F4F1EA] flex items-center justify-center shrink-0">
              <MessageCircle className="w-4 h-4" />
            </span>
            <h3 className="font-display font-semibold text-base text-[#181E1A] truncate">
              {t.participate.qrModalTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 border border-[#E2DDD3] bg-white hover:bg-[#181E1A] hover:text-[#F4F1EA] text-[#181E1A] flex items-center justify-center rounded-lg transition-colors shrink-0 cursor-pointer"
            aria-label={t.nav.closeMenu}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col items-center text-center space-y-5">
          <p className="text-xs text-[#181E1A]/80 leading-relaxed max-w-xs">
            {t.participate.qrModalDesc}
          </p>

          <div className="p-4 bg-white border border-[#E2DDD3] rounded-xl shadow-xs">
            <QRCodeSVG
              value={whatsappUrl}
              size={200}
              bgColor="#FFFFFF"
              fgColor="#181E1A"
              level="M"
            />
          </div>

          {formattedPhone && (
            <div className="w-full bg-[#EAE5DA]/75 border border-[#E2DDD3] rounded-lg px-4 py-2.5">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-[#181E1A]/60">
                {t.participate.whatsappNumberLabel}
              </div>
              <div className="text-sm font-bold text-[#181E1A] tracking-tight mt-0.5">
                {formattedPhone}
              </div>
            </div>
          )}

          {templateMessage && (
            <p className="text-[11px] text-[#181E1A]/70 leading-relaxed border-t border-[#E2DDD3] pt-3 w-full">
              “{templateMessage}”
            </p>
          )}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 bg-[#1C4532] hover:bg-[#143324] text-[#F4F1EA] text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors rounded-lg shadow-xs"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>{t.participate.openWhatsappWeb}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
}
