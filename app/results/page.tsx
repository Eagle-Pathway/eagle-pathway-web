import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import CaseStudyCard from '../components/CaseStudyCard';
import PlacementLogos from '../components/PlacementLogos';
import { stats, testimonials, site } from '../content/site';

export const metadata: Metadata = {
  title: 'Proven Results & Admissions | Eagle Pathway',
  description:
    'Real student outcomes, university admissions (Oxford, McGill, UBC, Edinburgh) and $1M+ scholarships secured for Ethiopian students guided by Eagle Pathway.',
  alternates: {
    canonical: `${site.url}/results`,
  },
};

const statAccents = ['text-[#1D4ED8]', 'text-[#D97706]', 'text-[#059669]', 'text-[#0B1535]'];

export default function ResultsPage() {
  return (
    <>
      {/* Soft Atmospheric Mesh Hero */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] pt-14 pb-16 lg:pt-20 lg:pb-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -left-20 h-96 w-96 rounded-full bg-[#1D4ED8]/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-12 right-0 h-80 w-80 rounded-full bg-[#F59E0B]/16 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 left-1/2 h-80 w-96 -translate-x-1/2 rounded-full bg-[#059669]/14 blur-3xl"
        />
        <div aria-hidden className="bg-dot-field pointer-events-none absolute inset-0 opacity-55" />

        <div className="relative mx-auto flex max-w-[1380px] flex-col items-center px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-white/90 px-4 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#0B1535] uppercase shadow-xs backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#059669]" />
            Proven Results
          </span>

          <h1 className="mt-6 max-w-4xl text-[clamp(2.4rem,5.4vw,4.35rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#0B1535]">
            Outcomes that{' '}
            <span className="bg-gradient-to-r from-[#1D4ED8] via-[#0B1535] to-[#059669] bg-clip-text text-transparent">
              speak for themselves.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            We measure our work by real university admissions, full-funding offers, test score jumps, and families given clear weekly visibility.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="https://forms.gle/NL2oB6mHHUscnZo9A"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0B1535] px-6 text-sm font-semibold text-white shadow-lg shadow-[#0B1535]/15 transition-all hover:bg-[#1D4ED8]"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="h-4 w-4 text-[#F59E0B]" />
            </a>
            <Link
              href="/services"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#CBD5E1] bg-white/90 px-6 text-sm font-semibold text-[#0B1535] backdrop-blur-sm transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <span>Explore Services</span>
            </Link>
          </div>

          <div className="mt-12 grid w-full max-w-5xl grid-cols-2 divide-x divide-y divide-[#E2E8F0] overflow-hidden rounded-2xl border border-[#1D4ED8]/15 bg-white/90 text-left shadow-sm backdrop-blur-md md:grid-cols-4 md:divide-y-0">
            {stats.map((s, idx) => (
              <div key={s.label} className="p-5 sm:p-6">
                <div className={`font-mono text-[10px] font-bold ${statAccents[idx % statAccents.length]}`}>
                  0{idx + 1} / OUTCOME
                </div>
                <div className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-bold text-[#0B1535] tabular-nums sm:text-3xl">
                  {s.value}
                </div>
                <div className="mt-1 text-xs font-semibold text-[#0B1535]">{s.label}</div>
                <div className="text-[11px] text-[#64748B]">{s.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PlacementLogos />

      {/* Case Studies */}
      <section className="bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1D4ED8]/20 bg-[#EFF6FF] px-3.5 py-1 font-mono text-[11px] font-semibold text-[#1D4ED8] uppercase">
              Case Studies
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B1535] sm:text-4xl">
              Stories from our students &amp; parents.
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Names abbreviated for student privacy. Placements verified by our advisory team.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {testimonials.map((t) => (
              <CaseStudyCard key={t.name} item={t} />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA — Rich Royal Sapphire Mesh */}
      <section className="bg-[#F8FAFC] px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-[1380px] overflow-hidden rounded-3xl border border-[#1D4ED8]/30 bg-[#0B1535] p-8 text-center text-white shadow-xl sm:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-[#1D4ED8]/30 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-[#F59E0B]/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#059669]/15 blur-3xl"
          />

          <div className="relative">
            <span className="font-mono text-[11px] font-semibold tracking-wider text-[#F59E0B] uppercase">
              2027 Intake &amp; Scholarship Desk
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
              Ready to map your realistic scholarship pathway?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300">
              Book a consultation and receive an honest assessment of your target universities and test readiness.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href="https://forms.gle/NL2oB6mHHUscnZo9A"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0B1535] shadow-md transition-all hover:bg-[#F59E0B]"
              >
                <span>Book Consultation</span>
                <ArrowUpRight className="h-4 w-4 text-[#1D4ED8]" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
