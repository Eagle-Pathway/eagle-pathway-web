'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Globe,
  Languages,
  MapPin,
  Phone,
  Send,
  Users,
} from 'lucide-react';
import { site } from '@/app/content/site';

type Tone = 'cobalt' | 'amber' | 'emerald';

const toneStyles: Record<
  Tone,
  {
    topBar: string;
    iconBox: string;
    badge: string;
    check: string;
    hoverBorder: string;
  }
> = {
  cobalt: {
    topBar: 'bg-gradient-to-r from-[#1D4ED8] to-[#3B82F6]',
    iconBox: 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]',
    badge: 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1E40AF]',
    check: 'text-[#1D4ED8]',
    hoverBorder: 'hover:border-[#93C5FD]',
  },
  amber: {
    topBar: 'bg-gradient-to-r from-[#E8920A] to-[#FBBF24]',
    iconBox: 'border-[#FDE68A] bg-[#FFFBEB] text-[#D97706]',
    badge: 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]',
    check: 'text-[#E8920A]',
    hoverBorder: 'hover:border-[#FCD34D]',
  },
  emerald: {
    topBar: 'bg-gradient-to-r from-[#059669] to-[#10B981]',
    iconBox: 'border-[#A7F3D0] bg-[#ECFDF5] text-[#059669]',
    badge: 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]',
    check: 'text-[#059669]',
    hoverBorder: 'hover:border-[#6EE7B7]',
  },
};

const categories = [
  { id: 'all', label: 'All Programs' },
  { id: 'curriculum', label: 'School (KG–12)' },
  { id: 'testprep', label: 'SAT / IELTS / TOEFL' },
  { id: 'languages', label: 'Languages & Skills' },
];

const programs: {
  id: string;
  category: string;
  idx: string;
  tone: Tone;
  title: string;
  badge: string;
  description: string;
  outcomes: string[];
  icon: typeof BookOpen;
}[] = [
  {
    id: 'math-science',
    category: 'curriculum',
    idx: '01',
    tone: 'cobalt',
    title: 'Mathematics & Natural Sciences',
    badge: 'Grades 1–12',
    description:
      'Concept-first tutoring in Algebra, Calculus, Physics, Chemistry, and Biology. Supports national, IB, IGCSE, and AP syllabi.',
    outcomes: ['94% grade improvement', 'Personalized weekly study plan', 'National & ESSLCE readiness'],
    icon: BookOpen,
  },
  {
    id: 'sat-act',
    category: 'testprep',
    idx: '02',
    tone: 'amber',
    title: 'Digital SAT & ACT Prep',
    badge: 'Target 1450+',
    description:
      'Adaptive diagnostic drills, quantitative problem-solving shortcuts, evidence-based reading techniques, and weekly timed exams.',
    outcomes: ['Average +210 SAT point gain', 'Adaptive portal drills included', 'Full scholarship eligibility boost'],
    icon: Award,
  },
  {
    id: 'ielts-toefl',
    category: 'testprep',
    idx: '03',
    tone: 'emerald',
    title: 'IELTS, TOEFL & Duolingo English',
    badge: 'Band 7.5+ Target',
    description:
      'Structured Speaking, Writing Task 1 & 2, Listening, and Reading coaching with simulated timed feedback sessions.',
    outcomes: ['1-on-1 speaking evaluations', 'Academic essay rubric feedback', 'Accepted by global universities'],
    icon: Globe,
  },
  {
    id: 'early-years',
    category: 'curriculum',
    idx: '04',
    tone: 'amber',
    title: 'Primary Reading, Phonics & Habits',
    badge: 'KG–Grade 6',
    description:
      'Patient, encouraging tutors helping young learners build early literacy, numeracy fluency, and calm homework routines.',
    outcomes: ['Bilingual Amharic & English', 'Visual interactive lessons', 'Bi-weekly parent progress reports'],
    icon: Users,
  },
  {
    id: 'languages',
    category: 'languages',
    idx: '05',
    tone: 'cobalt',
    title: 'Global Languages (German, Italian, French, Amharic)',
    badge: 'A1–C1 Levels',
    description:
      'Focused speaking, listening, and exam prep for university applicants heading abroad and Ethiopian heritage learners worldwide.',
    outcomes: ['Goethe & embassy exam prep', 'Heritage Amharic fluency', 'Native-level conversation sessions'],
    icon: Languages,
  },
  {
    id: 'stem-coding',
    category: 'languages',
    idx: '06',
    tone: 'emerald',
    title: 'Academic Coding & Research Skills',
    badge: 'STEM Portfolio',
    description:
      'Python fundamentals, data analysis, and research methodology for high school and early university students building global applications.',
    outcomes: ['Hands-on capstone project', 'GitHub & portfolio guidance', 'Admissions-ready artifacts'],
    icon: CheckCircle2,
  },
];

export default function TutoringShowcase() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredPrograms =
    activeCategory === 'all'
      ? programs
      : programs.filter((p) => p.category === activeCategory);

  return (
    <section className="relative overflow-hidden border-y border-[#E2E8F5] bg-gradient-to-b from-[#F8FAFF] via-[#F2F6FE] to-white py-20 lg:py-24">
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#1D4ED8]/8 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-1/5 bottom-10 h-64 w-64 rounded-full bg-[#F59E0B]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Header Split */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#1D4ED8] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
              Tutoring &amp; Academic Coaching
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B1535] sm:text-4xl lg:text-[2.65rem]">
              In-person across Addis Ababa. Online everywhere worldwide.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Every student starts with a baseline diagnostic and is matched within 48 hours—in-home across Addis Ababa sub-cities or live online in any country worldwide.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white px-4 py-2 text-xs font-semibold text-[#0B1535] shadow-xs">
              <MapPin className="h-3.5 w-3.5 text-[#1D4ED8]" />
              Addis Ababa In-Person
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-2 text-xs font-semibold text-[#065F46] shadow-xs">
              <Globe className="h-3.5 w-3.5 text-[#059669]" />
              Online Worldwide (All Countries)
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-[#0B1535] text-white shadow-[0_8px_20px_-6px_rgba(29,78,216,0.45)]'
                    : 'border border-[#DCE4F5] bg-white text-[#475569] hover:border-[#1D4ED8]/40 hover:text-[#0B1535]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Grid of Programs (guaranteed balanced 2-col or 3-col without orphan cards) */}
        <div
          className={`mt-8 grid gap-5 ${
            filteredPrograms.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {filteredPrograms.map((prog) => {
            const IconComponent = prog.icon;
            const tone = toneStyles[prog.tone];
            return (
              <motion.article
                key={prog.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F5] bg-white shadow-[0_10px_28px_-18px_rgba(11,21,53,0.14)] transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-18px_rgba(29,78,216,0.22)] ${tone.hoverBorder}`}
              >
                <div>
                  <div className={`h-1.5 w-full ${tone.topBar}`} />
                  <div className="p-6 pb-0">
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${tone.iconBox}`}
                      >
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${tone.badge}`}
                        >
                          {prog.badge}
                        </span>
                        <span className="font-mono text-xs font-bold text-[#94A3B8]">
                          {prog.idx}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-5 text-lg font-bold tracking-tight text-[#0B1535]">
                      {prog.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {prog.description}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[#EEF2FA] bg-[#FAFBFD] px-6 py-4">
                  {prog.outcomes.map((o) => (
                    <li key={o} className="flex items-center gap-2 text-xs font-medium text-[#334155]">
                      <CheckCircle2 className={`h-3.5 w-3.5 shrink-0 ${tone.check}`} />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Dedicated Tutoring Action Bar (Strictly separated from Scholarship Forms) */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-[#1E3A8A]/60 bg-[#0B1535] p-6 text-white shadow-[0_24px_48px_-24px_rgba(11,21,53,0.7)] sm:p-8">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_110%_at_15%_20%,rgba(29,78,216,0.38),transparent_70%),radial-gradient(ellipse_45%_90%_at_90%_85%,rgba(245,158,11,0.22),transparent_65%)]"
          />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-[#FBBF24] uppercase">
                Direct Tutoring Desk · 48-Hour Placement
              </span>
              <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                Need an in-person Addis Ababa tutor or global online coach?
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Speak directly with our tutoring coordinator or book your first session via Telegram—available across Ethiopia and worldwide.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${site.tutoring.phone1}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-5 py-3 text-sm font-bold text-[#0B1535] shadow-md transition-all hover:bg-[#FBBF24] active:scale-[0.98]"
              >
                <Phone className="h-4 w-4 text-[#0B1535]" />
                <span>{site.tutoring.phone1Display}</span>
              </a>
              <a
                href={site.tutoring.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-[#38BDF8]/60 hover:bg-[#1D4ED8]/50"
              >
                <Send className="h-4 w-4 text-[#38BDF8]" />
                <span>{site.tutoring.handle}</span>
              </a>
              <Link
                href="/tutoring"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5"
              >
                <span>Full Tutoring Guide</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
