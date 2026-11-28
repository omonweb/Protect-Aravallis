import { SamplePosterItem } from "@/lib/cms/types";

interface ProtestPosterGraphicProps {
  poster: SamplePosterItem;
  large?: boolean;
}

export function ProtestPosterGraphic({
  poster,
  large = false,
}: ProtestPosterGraphicProps) {
  return (
    <div
      style={{
        backgroundColor: poster.bg,
        color: poster.fg,
        borderColor: poster.rule,
      }}
      className={`w-full aspect-[3/4] border flex flex-col justify-between select-none rounded-lg shadow-xs ${
        large ? "p-6 sm:p-7" : "p-4"
      }`}
    >
      {/* Top Header */}
      <div
        className="flex items-center justify-between pb-2 border-b"
        style={{ borderColor: `${poster.fg}28` }}
      >
        <span
          className={`font-label opacity-80 ${
            large ? "text-[10px]" : "text-[8.5px]"
          }`}
        >
          {poster.refCode}
        </span>
        <span
          className={large ? "w-5 h-1.5" : "w-3.5 h-1"}
          style={{ backgroundColor: poster.accent }}
        />
      </div>

      {/* Center Headline */}
      <div className="my-auto py-3 space-y-2">
        <div
          className={`font-display font-extrabold uppercase tracking-tight leading-[0.94] ${
            large ? "text-4xl sm:text-5xl" : "text-[22px]"
          }`}
        >
          <div>{poster.line1}</div>
          <div style={{ color: poster.accent }} className="mt-1">
            {poster.line2}
          </div>
        </div>
        <p
          className={`font-label opacity-85 pt-2 ${
            large ? "text-[11px]" : "text-[8.5px]"
          }`}
        >
          {poster.kicker}
        </p>
      </div>

      {/* Bottom Ridge SVG & Footer */}
      <div>
        <svg
          viewBox="0 0 200 22"
          className="w-full h-auto mb-2"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 22 L38 7 L78 16 L124 3 L166 15 L200 8 L200 22 Z"
            fill={poster.accent}
            fillOpacity={poster.bg === "#C2411D" ? 0.85 : 0.92}
          />
        </svg>
        <div
          className={`pt-2 border-t flex items-center justify-between gap-2 font-label opacity-80 ${
            large ? "text-[10px]" : "text-[8px]"
          }`}
          style={{ borderColor: `${poster.fg}28` }}
        >
          <span>{poster.footer}</span>
          <span className="text-right">ARAVALLI BIOSPHERE RESERVE</span>
        </div>
      </div>
    </div>
  );
}
