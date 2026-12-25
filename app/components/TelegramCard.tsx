import { ArrowUpRight, Send } from 'lucide-react';
import { site } from '@/app/content/site';

export default function TelegramCard() {
  return (
    <a
      href={site.telegram.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block overflow-hidden rounded-2xl border border-[#1E3A8A]/60 bg-gradient-to-br from-[#0B1535] via-[#0F1E4D] to-[#132968] p-7 text-white shadow-[0_24px_48px_-24px_rgba(11,21,53,0.75)] transition-all hover:-translate-y-0.5 hover:border-[#3B82F6]/70 sm:p-9"
    >
      {/* Atmospheric Cobalt & Warm Amber Radial Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(29,78,216,0.45),transparent_55%),radial-gradient(circle_at_15%_90%,rgba(245,158,11,0.22),transparent_50%)]"
      />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[#FBBF24] shadow-[0_0_24px_rgba(245,158,11,0.25)] backdrop-blur-xs">
            <Send className="h-5 w-5" />
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {site.telegram.members} members
          </span>
        </div>

        <div className="mt-7">
          <span className="font-mono text-[11px] font-semibold tracking-wider text-[#FBBF24] uppercase">
            Official Telegram Community
          </span>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
            Daily global scholarship &amp; admissions alerts
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            Join thousands of Ethiopian applicants receiving verified deadlines, CSC/DAAD/DSU guides, and live Q&amp;A updates completely free.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-5 py-2.5 text-sm font-bold text-[#0B1535] shadow-md transition-colors group-hover:bg-[#FBBF24]">
            <span>Open {site.telegram.handle}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </div>
    </a>
  );
}
