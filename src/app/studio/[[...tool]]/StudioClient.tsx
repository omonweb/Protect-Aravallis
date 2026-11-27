"use client";

import { NextStudio } from "next-sanity/studio";
import sanityConfig from "@/sanity/sanity.config";
import Link from "next/link";

export function StudioClient() {
  const isSanityConfigured = Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID);

  if (!isSanityConfigured) {
    return (
      <div className="min-h-screen bg-[#121311] text-[#F4F1EA] flex items-center justify-center p-6">
        <div className="max-w-xl w-full bg-[#1D1E1B] border border-white/20 p-8 space-y-6 rounded-none shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/15 pb-4">
            <div>
              <span className="font-label text-xs text-[#C2411D]">Sanity Studio</span>
              <h1 className="font-display text-3xl uppercase tracking-tight text-[#F4F1EA] mt-1">
                Mock Mode Active
              </h1>
            </div>
            <span className="px-2.5 py-1 bg-[#1C4532] text-[#F4F1EA] font-label text-[10px] font-semibold">
              LOCAL MOCK MODE
            </span>
          </div>

          <p className="text-sm text-[#EAE5DA]/85 leading-relaxed">
            The Save Aravalli campaign is currently running in <strong>Mock Fallback Mode</strong> using
            local seed data (4 range states, 12 partner NGOs, 10 redacted appeals, 15 citizen voices, 3
            demo videos, 4 posters).
          </p>

          <div className="bg-[#121311] border border-white/15 p-4 space-y-2">
            <h2 className="font-label text-xs text-[#EAE5DA] font-semibold">
              To Connect Sanity Studio:
            </h2>
            <ol className="list-decimal list-inside text-xs text-[#EAE5DA]/80 space-y-1.5 leading-relaxed">
              <li>
                Create or select a project at{" "}
                <a
                  href="https://sanity.io/manage"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C2411D] underline"
                >
                  sanity.io/manage
                </a>
              </li>
              <li>
                Add{" "}
                <code className="bg-white/10 px-1 py-0.5 text-[#F4F1EA]">
                  NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
                </code>{" "}
                to{" "}
                <code className="bg-white/10 px-1 py-0.5 text-[#F4F1EA]">.env.local</code>
              </li>
              <li>
                Ensure CORS credentials for{" "}
                <code className="bg-white/10 px-1 py-0.5 text-[#F4F1EA]">
                  http://localhost:3000
                </code>{" "}
                are allowed in Sanity API settings
              </li>
              <li>Restart the dev server</li>
            </ol>
          </div>

          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex items-center justify-center px-5 py-3 bg-[#C2411D] hover:bg-[#A63515] text-[#F4F1EA] font-label text-xs font-medium transition-colors rounded-none"
            >
              Return to Campaign Site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <NextStudio config={sanityConfig} />;
}
