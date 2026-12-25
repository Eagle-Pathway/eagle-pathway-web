'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, GraduationCap, Phone, Send, X } from 'lucide-react';
import { site } from '@/app/content/site';

export default function FloatingTelegramWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[332px] overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white shadow-[0_24px_50px_-14px_rgba(11,21,53,0.3)]"
          >
            <div className="relative flex items-center justify-between overflow-hidden bg-[#0B1535] px-4 py-3.5 text-white">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_20%,rgba(29,78,216,0.45),transparent_65%)]"
              />
              <div className="relative">
                <span className="font-mono text-[10px] font-semibold tracking-wider text-[#FBBF24] uppercase">
                  Direct Routing
                </span>
                <h4 className="text-sm font-bold text-white">Eagle Pathway Desk</h4>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close quick connect"
                className="relative flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/10 text-slate-200 transition-colors hover:bg-white/20 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="divide-y divide-[#EEF2FA] text-xs">
              <a
                href={`tel:${site.tutoring.phone1}`}
                className="flex items-center justify-between px-4 py-3 font-medium text-[#0B1535] transition-colors hover:bg-[#F8FAFF]"
              >
                <span className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-[#0B1535]">Tutoring Hotline</span>
                    <span className="font-mono text-[11px] text-[#64748B]">
                      {site.tutoring.phone1Display}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#1D4ED8]" />
              </a>

              <a
                href={site.tutoring.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-3 font-medium text-[#0B1535] transition-colors hover:bg-[#F6FEF9]"
              >
                <span className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] text-[#059669]">
                    <Send className="h-3.5 w-3.5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-[#0B1535]">Tutoring Telegram</span>
                    <span className="font-mono text-[11px] text-[#047857]">
                      {site.tutoring.handle}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#059669]" />
              </a>

              <a
                href="https://forms.gle/eUrPE13Gt2GL4D3y9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-3 font-medium text-[#0B1535] transition-colors hover:bg-[#FFFDF7]"
              >
                <span className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#FDE68A] bg-[#FFFBEB] text-[#D97706]">
                    <GraduationCap className="h-3.5 w-3.5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-[#0B1535]">
                      Scholarship Bootcamp 2027
                    </span>
                    <span className="text-[11px] text-[#64748B]">Study Abroad Registration</span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#E8920A]" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle Direct Connect"
        className="inline-flex items-center gap-2.5 rounded-full border border-[#1D4ED8]/50 bg-[#0B1535] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_12px_30px_-8px_rgba(11,21,53,0.55)] transition-all hover:border-[#3B82F6] hover:bg-[#112254] active:translate-y-px"
      >
        <span className="h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
        <span>Direct Connect</span>
      </button>
    </div>
  );
}
