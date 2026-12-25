import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Compass, FileCheck2, LineChart, ShieldCheck } from 'lucide-react';
import Icon from '../components/Icon';
import FAQ from '../components/services/FAQ';
import AppButtons from '../components/AppButtons';
import { steps, features, faqs, site } from '../content/site';

export const metadata: Metadata = {
  title: 'How It Works | Eagle Pathway — 4-Step Scholarship Guidance',
  description:
    'Discover our structured 4-step process — discovery, planning, execution and submission — with weekly tracking for Ethiopian students targeting global scholarships.',
  alternates: {
    canonical: `${site.url}/how-it-works`,
  },
};

const overviewPillars = [
  {
    code: '01 · Diagnostic',
    title: 'Profile & Goal Review',
    detail: 'Academic history, exam readiness & scholarship fit',
    icon: Compass,
    badge: 'bg-[#EFF6FF] text-[#1D4ED8]',
  },
  {
    code: '02 · Strategy',
    title: 'Tailored Shortlist',
    detail: 'Matched universities, deadlines & funding tracks',
    icon: ShieldCheck,
    badge: 'bg-[#FFFBEB] text-[#D97706]',
  },
  {
    code: '03 · Coaching',
    title: 'SOP & Test Readiness',
    detail: 'Structured essay iterations & 1-on-1 prep',
    icon: FileCheck2,
    badge: 'bg-[#ECFDF5] text-[#059669]',
  },
  {
    code: '04 · Oversight',
    title: 'Weekly Family Sync',
    detail: 'Shared milestones & pre-submission audits',
    icon: LineChart,
    badge: 'bg-[#EEF2FF] text-[#0B1535]',
  },
];

const phaseThemes = [
  { bar: 'bg-[#1D4ED8]', week: 'text-[#1D4ED8]', num: 'bg-[#EFF6FF] text-[#1D4ED8]' },
  { bar: 'bg-[#F59E0B]', week: 'text-[#D97706]', num: 'bg-[#FFFBEB] text-[#D97706]' },
  { bar: 'bg-[#059669]', week: 'text-[#059669]', num: 'bg-[#ECFDF5] text-[#059669]' },
  { bar: 'bg-[#0B1535]', week: 'text-[#0B1535]', num: 'bg-[#EEF2FF] text-[#0B1535]' },
];

export default function HowItWorksPage() {
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Secure International Scholarships with Eagle Pathway',
    description:
      'A structured 4-step process for Ethiopian students to apply for and secure global university admissions and scholarships.',
    step: steps.map((s, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: s.title,
      text: s.description,
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([howToSchema, faqSchema]) }}
      />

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
          className="pointer-events-none absolute -bottom-24 left-1/2 h-80 w-96 -translate-x-1/2 rounded-full bg-[#059669]/12 blur-3xl"
        />
        <div aria-hidden className="bg-dot-field pointer-events-none absolute inset-0 opacity-55" />

        <div className="relative mx-auto flex max-w-[1380px] flex-col items-center px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#1D4ED8]/20 bg-white/90 px-4 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#0B1535] uppercase shadow-xs backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
            How It Works
          </span>

          <h1 className="mt-6 max-w-4xl text-[clamp(2.4rem,5.4vw,4.35rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#0B1535]">
            A structured path from{' '}
            <span className="bg-gradient-to-r from-[#1D4ED8] via-[#0B1535] to-[#059669] bg-clip-text text-transparent">
              week one to submission.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Zero guesswork. Every student follows a shared roadmap with clear weekly owners, reviewed deliverables, and transparent family updates.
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
              <span>View Services</span>
            </Link>
          </div>

          {/* Authentic Factual Overview Pillars */}
          <div className="mt-12 grid w-full max-w-5xl grid-cols-1 divide-y divide-[#E2E8F0] overflow-hidden rounded-2xl border border-[#1D4ED8]/15 bg-white/90 text-left shadow-sm backdrop-blur-md md:grid-cols-4 md:divide-x md:divide-y-0">
            {overviewPillars.map((pillar) => {
              const IconComp = pillar.icon;
              return (
                <div key={pillar.code} className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold text-[#64748B] uppercase">
                      {pillar.code}
                    </span>
                    <span className={`inline-flex h-7 w-7 items-center justify-center rounded-lg ${pillar.badge}`}>
                      <IconComp className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="mt-2.5 text-sm font-bold text-[#0B1535]">{pillar.title}</div>
                  <div className="mt-0.5 text-xs text-[#475569]">{pillar.detail}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 Weekly Phases */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/30 bg-[#FFFBEB] px-3.5 py-1 font-mono text-[11px] font-semibold text-[#B45309] uppercase">
              Execution Phases
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B1535] sm:text-4xl">
              Four clear phases to an offer letter.
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => {
              const theme = phaseThemes[i % phaseThemes.length];
              return (
                <div
                  key={step.title}
                  className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#1D4ED8]/35 hover:bg-white hover:shadow-md"
                >
                  <div className={`absolute inset-x-0 top-0 h-1 ${theme.bar}`} />
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] pt-1 pb-3">
                    <span className={`font-mono text-xs font-bold ${theme.week}`}>
                      {step.week}
                    </span>
                    <span className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-bold ${theme.num}`}>
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#0B1535]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Platform Split */}
      <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3.5 py-1 font-mono text-[11px] font-semibold text-[#059669] uppercase">
                The Platform
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B1535] sm:text-4xl">
                An app keeping students and families synced daily.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                Your roadmap, tasks, tutoring schedule, and advisor notes live in one place across Android and web.
              </p>
              <ul className="mt-6 space-y-2.5">
                {[
                  'Shared roadmap with milestones and task owners',
                  'Weekly progress updates for students and families',
                  'Built-in AI study guide for essay outlines and test prep',
                  'Direct messaging and live virtual classroom links',
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5 text-sm text-[#0B1535]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <AppButtons />
              </div>
            </div>

            <div className="grid gap-4 lg:col-span-6 sm:grid-cols-2">
              {features.slice(0, 4).map((f, i) => {
                const iconBox =
                  i === 0
                    ? 'bg-[#EFF6FF] text-[#1D4ED8] border-[#1D4ED8]/20'
                    : i === 1
                      ? 'bg-[#FFFBEB] text-[#D97706] border-[#F59E0B]/25'
                      : i === 2
                        ? 'bg-[#ECFDF5] text-[#059669] border-[#059669]/20'
                        : 'bg-[#EEF2FF] text-[#0B1535] border-[#0B1535]/20';

                return (
                  <div
                    key={f.title}
                    className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#1D4ED8]/35 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${iconBox}`}>
                        <Icon name={f.icon} size={18} />
                      </div>
                      <span className="font-mono text-[10px] font-bold text-[#64748B]">
                        0{i + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#0B1535]">{f.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">{f.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1D4ED8]/20 bg-[#EFF6FF] px-3.5 py-1 font-mono text-[11px] font-semibold text-[#1D4ED8] uppercase">
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B1535] sm:text-4xl">
              Common Questions
            </h2>
          </div>
          <FAQ questions={faqs} />
        </div>
      </section>
    </>
  );
}
