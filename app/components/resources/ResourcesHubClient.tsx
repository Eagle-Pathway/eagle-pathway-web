'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Download,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  Layers,
  ShieldCheck,
  Users,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  curriculumSequence,
  resourceCategories,
  resourcesData,
  type ResourceDoc,
} from '@/app/content/resources';

const categoryStyles: Record<
  ResourceDoc['category'],
  {
    topBar: string;
    badgeBg: string;
    iconBg: string;
    icon: typeof BookOpen;
  }
> = {
  'Standards & Training': {
    topBar: 'bg-[#1D4ED8]',
    badgeBg: 'border-[#1D4ED8]/20 bg-[#EFF6FF] text-[#1D4ED8]',
    iconBg: 'border-[#1D4ED8]/20 bg-[#EFF6FF] text-[#1D4ED8]',
    icon: BookOpen,
  },
  'Evaluation & Screening': {
    topBar: 'bg-[#F59E0B]',
    badgeBg: 'border-[#F59E0B]/30 bg-[#FFFBEB] text-[#B45309]',
    iconBg: 'border-[#F59E0B]/25 bg-[#FFFBEB] text-[#D97706]',
    icon: ClipboardCheck,
  },
  'Templates & Reporting': {
    topBar: 'bg-[#059669]',
    badgeBg: 'border-[#059669]/25 bg-[#ECFDF5] text-[#047857]',
    iconBg: 'border-[#059669]/20 bg-[#ECFDF5] text-[#059669]',
    icon: FileSpreadsheet,
  },
};

const onboardingFlow = [
  {
    step: '01',
    title: 'Adopt Core Standards',
    docNumber: 'Document 01',
    slug: 'teaching-and-learning-standards',
    summary:
      'Review our 10 non-negotiable standards covering preparation, lesson structure, active checks, safeguarding, and parent communication.',
  },
  {
    step: '02',
    title: 'Complete 15-Hour Academy',
    docNumber: 'Document 02',
    slug: 'tutor-academy-curriculum',
    summary:
      'Work through all eight training modules, practicum requirements, and classroom pedagogy before taking your live demo session.',
  },
  {
    step: '03',
    title: 'Prepare for Demo Evaluation',
    docNumber: 'Document 03',
    slug: 'tutor-assessment-rubric',
    summary:
      'Understand the weighted scoring rubric used to evaluate subject mastery, clarity, questioning, and safeguard habits.',
  },
  {
    step: '04',
    title: 'Run Diagnostics & Reports',
    docNumber: 'Documents 04–06',
    slug: 'grade-9-math-diagnostic',
    summary:
      'Baseline student skills, formalize a 12-week Individual Learning Plan, and send structured monthly progress reports to families.',
  },
];

export default function ResourcesHubClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showCurriculum, setShowCurriculum] = useState<boolean>(false);

  const filteredDocs =
    selectedCategory === 'All'
      ? resourcesData
      : resourcesData.filter((doc) => doc.category === selectedCategory);

  const categoryCounts = {
    All: resourcesData.length,
    'Standards & Training': resourcesData.filter(
      (d) => d.category === 'Standards & Training'
    ).length,
    'Evaluation & Screening': resourcesData.filter(
      (d) => d.category === 'Evaluation & Screening'
    ).length,
    'Templates & Reporting': resourcesData.filter(
      (d) => d.category === 'Templates & Reporting'
    ).length,
  };

  const categoryTabs: Array<{ title: 'All' | ResourceDoc['category']; description?: string }> = [
    {
      title: 'All',
      description:
        'All six published operational standards, tutor academy training modules, demo rubrics, screening assessments, and templates.',
    },
    ...resourceCategories,
  ];

  const activeCategoryMeta = categoryTabs.find((c) => c.title === selectedCategory);

  return (
    <>
      {/* How Tutors Use This Hub */}
      <section className="border-b border-[#E2E8F0] bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1D4ED8]/20 bg-[#EFF6FF] px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#1D4ED8] uppercase">
                <Layers className="h-3.5 w-3.5" />
                Recommended Workflow
              </span>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0B1535] sm:text-3xl">
                How new and active Eagle tutors use these materials
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:text-base">
                Read the standards and academy curriculum online first, inspect the assessment rubric before your demo, and download editable templates as assignments begin.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-semibold text-[#0B1535]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#059669]" />
                6 Published Documents
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-semibold text-[#0B1535]">
                <FileText className="h-3.5 w-3.5 text-[#1D4ED8]" />
                Web + Public DOCX Copies
              </span>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {onboardingFlow.map((item) => (
              <Link
                key={item.step}
                href={`/resources/${item.slug}`}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 transition-all hover:-translate-y-0.5 hover:border-[#1D4ED8]/40 hover:bg-white hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B1535] font-mono text-xs font-bold text-white">
                      {item.step}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#64748B] uppercase">
                      {item.docNumber}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0B1535] transition-colors group-hover:text-[#1D4ED8]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8]">
                  <span>Open document</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Main Document Directory */}
      <section id="library" className="bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#E2E8F0] pb-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/30 bg-[#FFFBEB] px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#B45309] uppercase">
                <GraduationCap className="h-3.5 w-3.5" />
                Operational Library · v1.0 Public Edition
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B1535] sm:text-4xl">
                Browse All Academy &amp; Practice Documents
              </h2>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Resource categories">
              {categoryTabs.map((cat) => {
                const active = selectedCategory === cat.title;
                const count = categoryCounts[cat.title] ?? 0;
                return (
                  <button
                    key={cat.title}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat.title)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      active
                        ? 'border-[#0B1535] bg-[#0B1535] text-white shadow-sm'
                        : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#1D4ED8]/40 hover:text-[#0B1535]'
                    }`}
                  >
                    <span>{cat.title}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                        active
                          ? 'bg-white/15 text-[#FBBF24]'
                          : 'bg-[#F1F5F9] text-[#64748B]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {activeCategoryMeta?.description && (
            <p className="mt-4 max-w-3xl text-sm text-[#475569]">
              {activeCategoryMeta.description}
            </p>
          )}

          {/* Balanced Document Cards Grid */}
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredDocs.map((doc) => {
              const style = categoryStyles[doc.category];
              const IconComponent = style.icon;
              return (
                <article
                  key={doc.slug}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1D4ED8]/40 hover:shadow-md sm:p-7"
                >
                  <div className={`absolute inset-x-0 top-0 h-1 ${style.topBar}`} />

                  <div>
                    <div className="flex items-start justify-between gap-3 pt-1">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${style.iconBg}`}
                      >
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${style.badgeBg}`}
                      >
                        {doc.category}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                      <span>Doc {doc.number}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {doc.readTime}
                      </span>
                    </div>

                    <h3 className="mt-2 text-xl font-bold leading-snug text-[#0B1535] transition-colors group-hover:text-[#1D4ED8]">
                      <Link href={`/resources/${doc.slug}`} className="focus:outline-none">
                        {doc.title}
                      </Link>
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                      {doc.subtitle}
                    </p>

                    <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#F1F5F9] bg-[#F8FAFC] px-3 py-2 text-xs text-[#475569]">
                      <Users className="h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" />
                      <span>
                        <strong className="font-semibold text-[#0B1535]">Audience:</strong>{' '}
                        {doc.audience}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#F1F5F9] pt-5">
                    <Link
                      href={`/resources/${doc.slug}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0B1535] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      <span>Read Online</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#FBBF24]" />
                    </Link>
                    <a
                      href={doc.docxUrl}
                      download
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0B1535] transition-colors hover:border-[#1D4ED8] hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
                      title={`Download ${doc.title} (.docx)`}
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>DOCX</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Curriculum Alignment & Public Governance Notice */}
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-7 lg:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#047857] uppercase">
                    Curriculum Alignment Verified
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-[#0B1535]">
                    Ethiopian Ministry Grade 9 Mathematics Alignment
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    Diagnostic assessment topics map against the Ethiopian Ministry of Education Grade 9 Mathematics textbook units. Unit 3 equations items (Q19–Q20) act as a readiness probe for upcoming units.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCurriculum((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-semibold text-[#0B1535] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                >
                  <span>{showCurriculum ? 'Hide 9 Units' : 'View 9 Units'}</span>
                  {showCurriculum ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {showCurriculum && (
                <div className="mt-5 grid gap-2 border-t border-[#E2E8F0] pt-4 sm:grid-cols-3">
                  {curriculumSequence.map((unit) => (
                    <div
                      key={unit}
                      className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0B1535]"
                    >
                      {unit}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] border-t-4 border-t-[#F59E0B] bg-white p-6 shadow-sm sm:p-7 lg:col-span-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F59E0B]/25 bg-[#FFFBEB] text-[#D97706]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0B1535]">
                    Public Governance &amp; Credential Notice
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                    Internal evaluator score sheets, facilitator scripts, and diagnostic marking keys are excluded from public pages and issued only to verified onboarding tutors. Completion of Eagle Tutor Academy prepares tutors for Eagle engagements and is an internal training benchmark rather than a government-issued teaching license.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
