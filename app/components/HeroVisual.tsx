'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Compass,
  FileCheck,
  Globe,
  GraduationCap,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { site } from '@/app/content/site';

type ShowcaseMode = 'scholarships-2027' | 'tutoring-addis' | 'tutoring-world';

type FeatureTile = {
  title: string;
  sub: string;
  dotColor: string;
  icon: React.ComponentType<{ className?: string }>;
};

const modeData: Record<
  ShowcaseMode,
  {
    tabLabel: string;
    badge: string;
    badgeClass: string;
    title: string;
    desc: string;
    highlights: string[];
    tilesTitle: string;
    tiles: FeatureTile[];
    actionTitle: string;
    actionDesc: string;
    actionPrimaryLabel: string;
    actionPrimaryHref: string;
    actionPrimaryExternal?: boolean;
    actionSecondaryLabel: string;
    actionSecondaryHref: string;
    actionSecondaryExternal?: boolean;
    extraLabel?: string;
    extraHref?: string;
  }
> = {
  'scholarships-2027': {
    tabLabel: '2027 Scholarships (CN · IT · DE)',
    badge: 'March & Sept 2027 Intake Open',
    badgeClass: 'border-[#F59E0B]/40 bg-[#FFFBEB] text-[#B45309]',
    title: 'China, Italy & Germany Priority Packages',
    desc: 'Complete admissions shortlisting, SOP & essay coaching, scholarship applications, and embassy visa preparation for Bachelor’s, Master’s & PhD.',
    highlights: ['Weekly Tracked Roadmap', 'Verified Document Audits', 'Parent Progress Access'],
    tilesTitle: 'Target Funding & Support Tracks',
    tiles: [
      { title: 'China CSC & Univ.', sub: 'March & Sept 2027 cycles', dotColor: 'bg-[#F59E0B]', icon: Award },
      { title: 'Italy Regional DSU', sub: 'Tuition + stipend grants', dotColor: 'bg-[#1D4ED8]', icon: Compass },
      { title: 'Germany Public / DAAD', sub: 'Uni-Assist & APS ready', dotColor: 'bg-[#059669]', icon: GraduationCap },
      { title: 'Visa & SOP Lab', sub: 'Essays & mock interviews', dotColor: 'bg-[#7C3AED]', icon: FileCheck },
    ],
    actionTitle: '2027 Scholarship Desk',
    actionDesc: 'Reserve a structured 2027 intake package or join our 20k+ scholarship alerts channel.',
    actionPrimaryLabel: 'Book 2027 Package',
    actionPrimaryHref: 'https://forms.gle/Fpcrq4bimki647M16',
    actionPrimaryExternal: true,
    actionSecondaryLabel: 'Scholarship Bootcamp',
    actionSecondaryHref: 'https://forms.gle/eUrPE13Gt2GL4D3y9',
    actionSecondaryExternal: true,
    extraLabel: `Scholarships ${site.telegram.handle}`,
    extraHref: site.telegram.url,
  },
  'tutoring-addis': {
    tabLabel: 'Addis Ababa Home Tutoring',
    badge: 'In-Person · Addis Ababa · 48h Match',
    badgeClass: 'border-[#1D4ED8]/30 bg-[#EFF6FF] text-[#1D4ED8]',
    title: 'Vetted Home Tutors Across Addis Ababa',
    desc: 'Background-checked specialists visiting your home across Bole, Sarbet, CMC, Ayat, Kazanchis, Old Airport, and Gerji.',
    highlights: ['100% Background Checked', '48-Hour Specialist Match', 'Weekly Parent Reports'],
    tilesTitle: 'Subjects & Grade Levels',
    tiles: [
      { title: 'KG – Grade 12', sub: 'Math, Science & English', dotColor: 'bg-[#1D4ED8]', icon: BookOpen },
      { title: 'National Exams', sub: 'Grade 6, 8 & 12 prep', dotColor: 'bg-[#059669]', icon: ShieldCheck },
      { title: 'Cambridge & IB', sub: 'IGCSE, AS & A-Levels', dotColor: 'bg-[#F59E0B]', icon: Award },
      { title: 'Digital SAT & IELTS', sub: 'Targeted score coaching', dotColor: 'bg-[#7C3AED]', icon: Compass },
    ],
    actionTitle: 'Tutoring Hotline & Telegram',
    actionDesc: 'Speak directly with our tutoring coordinator for fast in-home placement in Addis Ababa.',
    actionPrimaryLabel: `Call ${site.tutoring.phone1Display}`,
    actionPrimaryHref: `tel:${site.tutoring.phone1}`,
    actionSecondaryLabel: `Telegram ${site.tutoring.handle}`,
    actionSecondaryHref: site.tutoring.telegram,
    actionSecondaryExternal: true,
    extraLabel: 'Explore Full Tutoring Guide',
    extraHref: '/tutoring',
  },
  'tutoring-world': {
    tabLabel: 'Online Tutoring Worldwide',
    badge: 'Global Online · Any Country · Any Timezone',
    badgeClass: 'border-[#059669]/35 bg-[#ECFDF5] text-[#059669]',
    title: 'Live 1-on-1 Tutoring for Ethiopian Diaspora',
    desc: 'Interactive online instruction for Ethiopian students across the USA, Canada, UK, Europe, Middle East, Australia, and regional Ethiopia.',
    highlights: ['Fits Any Timezone', 'US, UK & IB Aligned', 'Direct Weekly Feedback'],
    tilesTitle: 'Covered International Tracks',
    tiles: [
      { title: 'US / UK / Canada', sub: 'Core Math & Sciences', dotColor: 'bg-[#059669]', icon: Globe },
      { title: 'AP, IB & Digital SAT', sub: 'Competitive exam prep', dotColor: 'bg-[#1D4ED8]', icon: Award },
      { title: 'Amharic & Literacy', sub: 'Heritage & fluent reading', dotColor: 'bg-[#F59E0B]', icon: BookOpen },
      { title: 'Coding & Research', sub: 'STEM portfolio projects', dotColor: 'bg-[#7C3AED]', icon: GraduationCap },
    ],
    actionTitle: 'Book Global Online Coach',
    actionDesc: 'Match with a live 1-on-1 online tutor adapted to your timezone and school curriculum.',
    actionPrimaryLabel: 'Explore Online Tutoring',
    actionPrimaryHref: '/tutoring',
    actionSecondaryLabel: `Telegram ${site.tutoring.handle}`,
    actionSecondaryHref: site.tutoring.telegram,
    actionSecondaryExternal: true,
    extraLabel: `Call ${site.tutoring.phone1Display}`,
    extraHref: `tel:${site.tutoring.phone1}`,
  },
};

export default function HeroVisual() {
  const [mode, setMode] = useState<ShowcaseMode>('scholarships-2027');
  const current = modeData[mode];

  return (
    <div className="mx-auto w-full max-w-[68rem] overflow-hidden rounded-[26px] border border-white/25 bg-white text-left shadow-[0_32px_90px_-20px_rgba(0,0,0,0.65)]">
      {/* Sleek Track Switcher Bar */}
      <div className="flex flex-col justify-between gap-3 border-b border-slate-200/90 bg-gradient-to-r from-[#F8FAFC] via-white to-[#EFF6FF]/60 p-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Eagle Pathway Programs">
          {(Object.keys(modeData) as ShowcaseMode[]).map((k) => {
            const active = mode === k;
            const icon =
              k === 'scholarships-2027' ? (
                <Award className="h-3.5 w-3.5" />
              ) : k === 'tutoring-addis' ? (
                <MapPin className="h-3.5 w-3.5" />
              ) : (
                <Globe className="h-3.5 w-3.5" />
              );

            return (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(k)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'text-white'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200/90 hover:text-[#0B1535]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="hero-track-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#0B1535] to-[#1D4ED8] shadow-sm"
                  />
                )}
                <span className={`relative z-10 ${active ? 'text-[#FBBF24]' : 'text-slate-400'}`}>
                  {icon}
                </span>
                <span className="relative z-10">{modeData[k].tabLabel}</span>
              </button>
            );
          })}
        </div>

        <a
          href={site.portal}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-4 text-xs font-bold text-[#1D4ED8] transition-colors hover:bg-[#DBEAFE]"
        >
          <GraduationCap className="h-3.5 w-3.5" />
          <span>Student Portal</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Rich 3-Column Program Body */}
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-[1.15fr_1.1fr_0.95fr]"
        >
          {/* Left: Rich Program Summary */}
          <div className="flex flex-col justify-between border-slate-200/80 bg-white p-6 sm:p-7 md:border-r">
            <div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-bold tracking-wider uppercase ${current.badgeClass}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {current.badge}
              </span>
              <h3 className="mt-4 text-xl font-extrabold tracking-tight text-[#0B1535] sm:text-[22px]">
                {current.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {current.desc}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
              {current.highlights.map((h) => (
                <span
                  key={h}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F8FAFC] px-3 py-1 text-[11px] font-semibold text-[#0B1535] ring-1 ring-slate-200/80"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
                  {h}
                </span>
              ))}
            </div>
          </div>

          {/* Center: 2x2 Bento Tile Grid */}
          <div className="border-t border-slate-200/80 bg-[#F8FAFC] p-6 sm:p-7 md:border-t-0 md:border-r">
            <span className="font-mono text-[11px] font-bold tracking-wider text-slate-500 uppercase">
              {current.tilesTitle}
            </span>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {current.tiles.map((tile) => {
                const TileIcon = tile.icon;
                return (
                  <div
                    key={tile.title}
                    className="rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-2xs transition-all hover:border-[#1D4ED8]/35 hover:shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]">
                        <TileIcon className="h-4 w-4" />
                      </span>
                      <span className={`h-2 w-2 rounded-full ${tile.dotColor}`} />
                    </div>
                    <div className="mt-3 text-xs font-bold text-[#0B1535]">{tile.title}</div>
                    <div className="mt-0.5 text-[11px] text-slate-500">{tile.sub}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Deep Sapphire Direct Action Panel */}
          <div className="relative flex flex-col justify-between overflow-hidden border-t border-slate-200/80 bg-gradient-to-br from-[#0B1535] via-[#122255] to-[#1A2B5F] p-6 text-white sm:p-7 md:border-t-0">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#F59E0B]/20 blur-2xl"
            />
            <div className="relative">
              <span className="font-mono text-[11px] font-bold tracking-wider text-[#FBBF24] uppercase">
                {current.actionTitle}
              </span>
              <p className="mt-2 text-xs leading-relaxed text-blue-100/85">
                {current.actionDesc}
              </p>

              <div className="mt-5 grid gap-2.5">
                {current.actionPrimaryExternal ? (
                  <a
                    href={current.actionPrimaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#FBBF24] px-4 py-3 text-xs font-bold text-[#060D21] shadow-md shadow-amber-500/15 transition-all hover:brightness-105"
                  >
                    <span>{current.actionPrimaryLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : current.actionPrimaryHref.startsWith('tel:') ? (
                  <a
                    href={current.actionPrimaryHref}
                    className="inline-flex items-center justify-between rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#FBBF24] px-4 py-3 text-xs font-bold text-[#060D21] shadow-md shadow-amber-500/15 transition-all hover:brightness-105"
                  >
                    <span className="flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5" />
                      {current.actionPrimaryLabel}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <Link
                    href={current.actionPrimaryHref}
                    className="inline-flex items-center justify-between rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#FBBF24] px-4 py-3 text-xs font-bold text-[#060D21] shadow-md shadow-amber-500/15 transition-all hover:brightness-105"
                  >
                    <span>{current.actionPrimaryLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                )}

                {current.actionSecondaryExternal ? (
                  <a
                    href={current.actionSecondaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    <span className="flex items-center gap-2">
                      <Send className="h-3.5 w-3.5 text-[#FBBF24]" />
                      {current.actionSecondaryLabel}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-white/75" />
                  </a>
                ) : (
                  <Link
                    href={current.actionSecondaryHref}
                    className="inline-flex items-center justify-between rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    <span>{current.actionSecondaryLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-white/75" />
                  </Link>
                )}

                {current.extraLabel && current.extraHref && (
                  current.extraHref.startsWith('http') ? (
                    <a
                      href={current.extraHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between px-1 pt-1 text-[11.5px] font-semibold text-[#7DD3FC] hover:text-white"
                    >
                      <span>{current.extraLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : current.extraHref.startsWith('tel:') ? (
                    <a
                      href={current.extraHref}
                      className="inline-flex items-center justify-between px-1 pt-1 text-[11.5px] font-semibold text-[#7DD3FC] hover:text-white"
                    >
                      <span>{current.extraLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <Link
                      href={current.extraHref}
                      className="inline-flex items-center justify-between px-1 pt-1 text-[11.5px] font-semibold text-[#7DD3FC] hover:text-white"
                    >
                      <span>{current.extraLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )
                )}
              </div>
            </div>

            <div className="relative mt-5 border-t border-white/15 pt-3 text-[11px] text-blue-200/80">
              Addis Ababa Office · Online Worldwide
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
