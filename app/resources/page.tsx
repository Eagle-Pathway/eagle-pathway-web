import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  FileCheck2,
  GraduationCap,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import ResourcesHubClient from '../components/resources/ResourcesHubClient';
import { site } from '../content/site';

export const metadata: Metadata = {
  title: 'Eagle Tutor Academy & Resources v3.0 | Teaching Standards & Training | Eagle Pathway',
  description:
    'Official Eagle Tutor Academy & Resources (Version 3.0) for tutors, academic coordinators, and families: Universal Teaching & Practice Standards, 15-Hour Curriculum, Tutor Selection Rubric, Baseline Diagnostic Toolkit, Individual Learning Plan, Monthly Progress Report, Session Plan, and Family & Learner Guide.',
  alternates: {
    canonical: `${site.url}/resources`,
  },
  openGraph: {
    title: 'Eagle Tutor Academy & Resources | Eagle Pathway',
    description:
      'Teaching standards, 15-hour tutor academy training, demo evaluation rubric, diagnostic screening, and progress templates for Eagle Pathway tutors.',
    url: `${site.url}/resources`,
    type: 'website',
    images: [{ url: '/og.png?v=2', width: 1200, height: 630, alt: 'Eagle Tutor Academy & Resources' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eagle Tutor Academy & Resources | Eagle Pathway',
    description:
      'Teaching standards, 15-hour tutor academy training, demo evaluation rubric, and templates for Eagle Pathway tutors.',
    images: ['/og.png?v=2'],
  },
};

export default function ResourcesPage() {
  return (
    <div className="bg-[#F8FAFC]">
      {/* Dark Sapphire Atmospheric Hero */}
      <section className="relative overflow-hidden bg-[#0B1535] py-16 text-white lg:py-22">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(rgba(148,163,184,0.35) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_18%_15%,rgba(29,78,216,0.35),transparent_70%),radial-gradient(ellipse_50%_50%_at_85%_85%,rgba(245,158,11,0.16),transparent_65%)]"
        />

        <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#FBBF24] uppercase backdrop-blur-sm">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Eagle Tutor Academy &amp; Practice Standards</span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
                Eagle Tutor Academy &amp; Resources
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Our operational library for new and active Eagle Pathway tutors serving families in Addis Ababa and Ethiopian students online worldwide. Review the teaching standards, complete the 15-hour academy curriculum, prepare for your demo assessment, and download student planning and monthly reporting templates.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href="/resources/teaching-and-learning-standards"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-6 py-3 text-sm font-bold text-[#0B1535] shadow-lg shadow-[#F59E0B]/20 transition-all hover:bg-[#FBBF24]"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Start with Teaching Standards</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#library"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/8 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-white/45 hover:bg-white/15"
                >
                  <span>Browse All 8 Resources</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-white/12 pb-3.5">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#FBBF24] uppercase">
                    Operational Library v3.0 · Public Hub
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#059669]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300 uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Live
                  </span>
                </div>

                <ul className="mt-4 space-y-3 text-sm text-slate-200">
                  <li className="flex items-start gap-3">
                    <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FBBF24]" />
                    <span>
                      <strong className="text-white">Universal Standards &amp; 15h Academy:</strong> 8 core standards, 6-stage lesson cycle, and 8 foundation modules readable online.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>
                      <strong className="text-white">Rubric &amp; Diagnostic Toolkit:</strong> Weighted demo rubric (9 criteria) and curriculum-neutral learner baseline framework.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                    <span>
                      <strong className="text-white">Templates &amp; Family Guide:</strong> Editable DOCX files for Learning Plans, Session Plans, Monthly Reports, and the Family Guide.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ResourcesHubClient />

      {/* Tutor Support & Onboarding Desk */}
      <section className="border-t border-[#E2E8F0] bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#0B1535] p-8 text-white shadow-xl sm:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-20 -right-12 h-64 w-64 rounded-full bg-[#1D4ED8]/30 blur-3xl"
            />
            <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-[#FBBF24] uppercase">
                  Tutor Support &amp; Onboarding Desk
                </span>
                <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                  Ready for practicum verification or tutor onboarding?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Verified Eagle tutors receive candidate assessment details, internal evaluator guidelines, and student placement briefings directly through our tutoring coordinator team.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`tel:${site.tutoring.phone1}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-5 py-3 text-sm font-bold text-[#0B1535] transition-colors hover:bg-[#FBBF24]"
                >
                  <Phone className="h-4 w-4" />
                  <span>{site.tutoring.phone1Display}</span>
                </a>
                <a
                  href={site.tutoring.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#F59E0B] hover:bg-white/20"
                >
                  <Send className="h-4 w-4 text-[#FBBF24]" />
                  <span>Tutoring {site.tutoring.handle}</span>
                </a>
                <Link
                  href="/terms"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-white/40 hover:text-white"
                >
                  <span>Tutor Engagement Terms</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
