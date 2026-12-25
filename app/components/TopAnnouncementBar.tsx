'use client';

import { useState } from 'react';
import { ArrowUpRight, Phone, Send, X } from 'lucide-react';
import { site } from '@/app/content/site';

export default function TopAnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="border-b border-white/10 bg-[#0B1535] text-white">
      <div className="mx-auto flex min-h-9 max-w-[1380px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
        {/* Left: 2027 Intake */}
        <a
          href="https://forms.gle/Fpcrq4bimki647M16"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-w-0 items-center gap-2 font-medium text-blue-100 transition-colors hover:text-white"
        >
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#F59E0B]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#FBBF24] uppercase ring-1 ring-[#F59E0B]/30">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
            2027 Intake
          </span>
          <span className="truncate text-blue-100/90 group-hover:text-white">
            China, Italy &amp; Germany (March &amp; Sept)
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#FBBF24] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        {/* Right: Tutorial & Tegegn Channel Links */}
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[11.5px]">
          <a
            href={`tel:${site.tutoring.phone1}`}
            className="hidden items-center gap-1 font-medium text-blue-200 transition-colors hover:text-white xl:inline-flex"
          >
            <Phone className="h-3 w-3 text-[#38BDF8]" />
            <span>{site.tutoring.phone1Display}</span>
          </a>

          <span className="hidden h-3 w-px bg-white/15 xl:inline-block" aria-hidden />

          <a
            href={site.tutoring.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-white transition-colors hover:text-[#FBBF24]"
          >
            <Send className="h-3 w-3 text-[#FBBF24]" />
            <span>Tutoring: {site.tutoring.handle}</span>
          </a>

          <span className="h-3 w-px bg-white/15" aria-hidden />

          <a
            href={site.telegram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-white transition-colors hover:text-[#38BDF8]"
          >
            <Send className="h-3 w-3 text-[#38BDF8]" />
            <span>Tegegn Channel: {site.telegram.handle}</span>
          </a>

          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss announcement bar"
            className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full text-blue-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
