import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Cpu,
  FileText,
  GraduationCap,
  LineChart,
  Smartphone,
} from 'lucide-react';
import { site, stats, features, testimonials, steps } from './content/site';
import HeroVisual from './components/HeroVisual';
import PlacementLogos from './components/PlacementLogos';
import PlatformCinema from './components/PlatformCinema';
import AmbientVideoLayer from './components/AmbientVideoLayer';
import TutoringShowcase from './components/TutoringShowcase';
import CaseStudyCard from './components/CaseStudyCard';
import TelegramCard from './components/TelegramCard';
import TrustStrip from './components/TrustStrip';
import AppButtons, { PlayLogo } from './components/AppButtons';

const featureIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  tutoring: GraduationCap,
  strategy: Compass,
  documents: FileText,
  tracking: LineChart,
  ai: Cpu,
  mobile: Smartphone,
};

const cardAccents = [
  'border-t-[#1D4ED8] bg-[#EFF6FF]/40 text-[#1D4ED8]',
  'border-t-[#E8920A] bg-[#FFFBEB]/50 text-[#D97706]',
  'border-t-[#059669] bg-[#ECFDF5]/40 text-[#059669]',
  'border-t-[#1A2B5F] bg-[#EEF2FF]/40 text-[#1A2B5F]',
  'border-t-[#7C3AED] bg-[#F5F3FF]/40 text-[#7C3AED]',
  'border-t-[#0284C7] bg-[#F0F9FF]/40 text-[#0284C7]',
];

export default function HomePage() {
  return (
    <div className="bg-[#FAFBFF] text-[#0B1535]">
      {/* ------------------------------------------------------------------ OPENING VIEWPORT HERO WITH FEATURE WALKTHROUGH FILM */}
      <section className="relative overflow-hidden border-b border-slate-800/40 bg-[#060D21] py-10 sm:py-12 lg:py-16">
        <AmbientVideoLayer
          opacityClass="opacity-95"
          scrimClass="from-[#060D21]/45 via-[#060D21]/20 to-[#060D21]/75"
        />

        <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy Column */}
            <div className="lg:col-span-5">
              <a
                href="https://forms.gle/Fpcrq4bimki647M16"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/35 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-blue-100 backdrop-blur-md transition-colors hover:bg-white/20"
              >
                <span className="h-2 w-2 rounded-full bg-[#FBBF24]" />
                <span>2027 Intake Open: China, Italy &amp; Germany</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#FBBF24]" />
              </a>

              <h1 className="mt-5 text-[clamp(2.35rem,4.3vw,3.85rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-white">
                From the classroom to a{' '}
                <span className="bg-gradient-to-r from-[#7DD3FC] via-[#FFFFFF] to-[#FBBF24] bg-clip-text text-transparent">
                  global scholarship
                </span>
                .
              </h1>

              <p className="mt-4 text-[15px] leading-relaxed text-blue-100/90 sm:text-[16.5px]">
                See how our vetted 1-on-1 home &amp; worldwide online tutoring, 2027 study abroad advising, and student portal work together in one connected platform.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={site.portal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#FBBF24] px-6 text-sm font-bold text-[#060D21] shadow-lg shadow-amber-500/20 transition-all hover:brightness-105 active:translate-y-px"
                >
                  <span>Launch Web App</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={site.app.android}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  <PlayLogo size={16} />
                  <span>Get Android App</span>
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-4 text-xs text-blue-100/80">
                <a
                  href="https://forms.gle/NL2oB6mHHUscnZo9A"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#FBBF24] hover:underline"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`tel:${site.tutoring.phone1}`}
                  className="font-medium text-white hover:text-[#7DD3FC]"
                >
                  Tutoring Hotline: {site.tutoring.phone1Display}
                </a>
              </div>
            </div>

            {/* Right Column: Live Feature Walkthrough Cinema Film ABOVE THE FOLD */}
            <div className="lg:col-span-7">
              <PlatformCinema />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ PLACEMENTS MARQUEE */}
      <PlacementLogos />

      {/* ------------------------------------------------------------------ 3-TRACK PROGRAM EXPLORER (2027 SCHOLARSHIPS DEFAULT OPEN) */}
      <section className="border-b border-slate-200/80 bg-[#F8FAFC] py-14 lg:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex rounded-full bg-[#FFFBEB] px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-[#B45309] uppercase">
                Programs &amp; Admissions
              </span>
              <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#0B1535] sm:text-3xl">
                Choose your pathway track.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
            >
              <span>Compare all services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* ------------------------------------------------------------------ VIBRANT KPI BAND */}
      <section className="border-b border-slate-200/80 bg-white py-10">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((s, idx) => (
              <div
                key={s.label}
                className="rounded-2xl border border-slate-200/90 bg-[#FAFBFF] p-5 transition-colors hover:border-[#1D4ED8]/40 sm:p-6"
              >
                <div className="font-mono text-[11px] font-bold text-[#1D4ED8]">
                  0{idx + 1} / OUTCOMES
                </div>
                <div className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[#0B1535] tabular-nums sm:text-4xl">
                  {s.value}
                </div>
                <div className="mt-1 text-sm font-bold text-[#0B1535]">{s.label}</div>
                <div className="text-xs text-slate-500">{s.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ CORE ARCHITECTURE */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full bg-[#EEF4FF] px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-[#1D4ED8] uppercase">
                Platform Architecture
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B1535] sm:text-4xl">
                Built for structured admissions &amp; tutoring clarity.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
            >
              <span>All service tracks</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f, idx) => {
              const IconComp = featureIcons[f.icon] || GraduationCap;
              const accent = cardAccents[idx % cardAccents.length];
              return (
                <div
                  key={f.title}
                  className={`rounded-2xl border border-slate-200 border-t-4 bg-white p-6 transition-all hover:shadow-md ${accent.split(' ')[0]}`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${accent.split(' ').slice(1).join(' ')}`}
                    >
                      <IconComp className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-400">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold tracking-tight text-[#0B1535]">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {f.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ TUTORING SHOWCASE */}
      <TutoringShowcase />

      {/* ------------------------------------------------------------------ 4-STAGE EXECUTION TIMELINE */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full bg-[#FFFBEB] px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-[#D97706] uppercase">
                Execution Process
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B1535] sm:text-4xl">
                Four structured phases to an offer letter.
              </h2>
            </div>
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
            >
              <span>Complete workflow</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-[#FAFBFF] p-6 transition-colors hover:border-[#1D4ED8]/40"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#FFFBEB] px-2.5 py-0.5 font-mono text-xs font-bold text-[#D97706]">
                    {step.week}
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-400">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#0B1535]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ VERIFIED RESULTS */}
      <section className="border-y border-slate-200/80 bg-gradient-to-b from-[#EEF4FF]/60 to-[#FAFBFF] py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-emerald-700 uppercase">
                Student Outcomes
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B1535] sm:text-4xl">
                Real admissions, funding, and score gains.
              </h2>
            </div>
            <Link
              href="/results"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
            >
              <span>View all results</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {testimonials.map((t) => (
              <CaseStudyCard key={t.name} item={t} />
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ PLATFORM & TELEGRAM HUB */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex rounded-full bg-[#EEF4FF] px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-[#1D4ED8] uppercase">
                Platform &amp; Community
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B1535] sm:text-4xl">
                Stay connected on mobile, web, and Telegram.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Whether raising exam scores in Addis Ababa, learning online from abroad, or preparing 2027 scholarship files — students and parents have clear visibility.
              </p>

              <TrustStrip />

              <div className="mt-8">
                <AppButtons />
              </div>
            </div>

            <div className="lg:col-span-6">
              <TelegramCard />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ VIBRANT CTA BAND */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative mx-auto flex max-w-[1380px] flex-col justify-between gap-8 overflow-hidden rounded-[28px] bg-[#060D21] p-8 text-white shadow-xl sm:p-12 lg:flex-row lg:items-center lg:p-14">
          <AmbientVideoLayer
            opacityClass="opacity-55"
            scrimClass="from-[#060D21]/60 via-[#060D21]/50 to-[#060D21]/80"
          />
          <div className="relative max-w-2xl">
            <span className="font-mono text-[11px] font-bold tracking-wider text-[#FBBF24] uppercase">
              2027 Intake &amp; Tutoring Desk
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Start with a clear, honest roadmap.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-blue-100/90 sm:text-base">
              Book a Scholarship &amp; Study Abroad Package for 2027 intake, or reach our direct tutoring line for in-person Addis Ababa &amp; global online tutors.
            </p>
          </div>

          <div className="relative flex flex-wrap gap-3">
            <a
              href="https://forms.gle/Fpcrq4bimki647M16"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#F59E0B] px-6 text-sm font-bold text-[#0B1535] transition-colors hover:bg-[#FBBF24]"
            >
              <span>Book 2027 Package</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              <span>Contact Desk</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
