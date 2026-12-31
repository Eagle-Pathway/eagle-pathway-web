import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronRight,
  Clock,
  Download,
  FileText,
  Info,
  List,
  Phone,
  Send,
  Users,
} from 'lucide-react';
import PrintButton from '@/app/components/resources/PrintButton';
import {
  resourcesData,
  type ResourceBlock,
  type ResourceDoc,
} from '@/app/content/resources';
import { site } from '@/app/content/site';

export function generateStaticParams() {
  return resourcesData.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = resourcesData.find((item) => item.slug === slug);
  if (!doc) {
    return { title: 'Resource Not Found | Eagle Pathway' };
  }

  return {
    title: `${doc.title} | Eagle Tutor Academy & Resources`,
    description: `${doc.subtitle} Published by Eagle Pathway Tutor Academy & Operations.`,
    alternates: {
      canonical: `${site.url}/resources/${doc.slug}`,
    },
    openGraph: {
      title: `${doc.title} | Eagle Tutor Academy`,
      description: doc.subtitle,
      url: `${site.url}/resources/${doc.slug}`,
      type: 'article',
      images: [{ url: '/og.png?v=2', width: 1200, height: 630, alt: doc.title }],
    },
  };
}

function renderBlock(block: ResourceBlock, idx: number) {
  switch (block.type) {
    case 'p':
      return (
        <p key={idx} className="text-[15px] leading-relaxed text-[#334155] sm:text-base">
          {block.text}
        </p>
      );
    case 'callout':
      return (
        <div
          key={idx}
          className="rounded-xl border border-[#1D4ED8]/20 border-l-4 border-l-[#1D4ED8] bg-[#EFF6FF]/65 px-4 py-3.5 text-sm leading-relaxed text-[#0B1535]"
        >
          {block.text}
        </div>
      );
    case 'ul':
      return (
        <ul key={idx} className="space-y-2 pl-5 text-[15px] leading-relaxed text-[#334155] list-disc marker:text-[#1D4ED8]">
          {block.items.map((item, itemIdx) => (
            <li key={itemIdx}>{item}</li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol key={idx} className="space-y-2 pl-5 text-[15px] leading-relaxed text-[#334155] list-decimal marker:font-semibold marker:text-[#0B1535]">
          {block.items.map((item, itemIdx) => (
            <li key={itemIdx}>{item}</li>
          ))}
        </ol>
      );
    case 'table':
      return (
        <div
          key={idx}
          className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white shadow-xs"
        >
          <table className="min-w-full border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#0B1535] text-white">
                {block.headers.map((header, hIdx) => (
                  <th
                    key={hIdx}
                    className="border-b border-[#1E3A8A] px-3.5 py-3 font-semibold tracking-wide whitespace-normal sm:px-4"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {block.rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className={rIdx % 2 === 1 ? 'bg-[#F8FAFC]' : 'bg-white'}
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-3.5 py-3 align-top leading-relaxed text-[#334155] sm:px-4"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null;
  }
}

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = resourcesData.findIndex((item) => item.slug === slug);
  if (currentIndex === -1) {
    notFound();
  }

  const doc: ResourceDoc = resourcesData[currentIndex];
  const prevDoc = currentIndex > 0 ? resourcesData[currentIndex - 1] : null;
  const nextDoc =
    currentIndex < resourcesData.length - 1 ? resourcesData[currentIndex + 1] : null;

  const tocSections = doc.sections.map((section, idx) => ({
    id: `sec-${idx}`,
    heading: section.heading,
    level: section.level,
  }));

  return (
    <div className="bg-[#F8FAFC]">
      {/* Dark Sapphire Header */}
      <section className="relative overflow-hidden bg-[#0B1535] py-12 text-white lg:py-16 print:bg-white print:text-black">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_15%_15%,rgba(29,78,216,0.32),transparent_70%)] print:hidden"
        />
        <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300 print:hidden"
          >
            <Link href="/" className="transition-colors hover:text-[#FBBF24]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
            <Link href="/resources" className="transition-colors hover:text-[#FBBF24]">
              Tutor Academy &amp; Resources
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
            <span className="font-medium text-white">{doc.title}</span>
          </nav>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/40 bg-[#F59E0B]/15 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#FBBF24] uppercase">
                  <FileText className="h-3 w-3" />
                  Document {doc.number} · {doc.badge}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1 font-mono text-[11px] text-slate-200">
                  <Clock className="h-3 w-3 text-sky-300" />
                  {doc.readTime}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl print:text-[#0B1535]">
                {doc.title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base print:text-[#475569]">
                {doc.subtitle}
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs text-slate-200">
                <Users className="h-3.5 w-3.5 text-[#FBBF24]" />
                <span>
                  <strong className="text-white">Audience:</strong> {doc.audience}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 print:hidden">
              <a
                href={doc.docxUrl}
                download
                className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-5 py-2.5 text-xs font-bold text-[#0B1535] shadow-md transition-colors hover:bg-[#FBBF24]"
              >
                <Download className="h-4 w-4" />
                <span>Download DOCX</span>
              </a>
              <PrintButton />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Sidebar */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Sticky Table of Contents Sidebar */}
            <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4 print:hidden">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
                  <List className="h-4 w-4 text-[#1D4ED8]" />
                  <h2 className="font-mono text-xs font-bold tracking-wider text-[#0B1535] uppercase">
                    On This Document
                  </h2>
                </div>
                <nav
                  aria-label="Document sections"
                  className="mt-3 max-h-[55vh] space-y-1 overflow-y-auto pr-1"
                >
                  {tocSections.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`block rounded-lg px-2.5 py-1.5 text-xs transition-colors hover:bg-[#EFF6FF] hover:text-[#1D4ED8] ${
                        item.level === 1
                          ? 'font-semibold text-[#0B1535]'
                          : 'pl-5 font-medium text-[#64748B]'
                      }`}
                    >
                      {item.heading}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Public Release Scope Notice */}
              <div className="rounded-2xl border border-[#F59E0B]/35 bg-[#FFFBEB] p-5">
                <div className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
                  <div>
                    <h3 className="text-xs font-bold tracking-wider text-[#0B1535] uppercase">
                      Public Edition Scope
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#78350F]">
                      {doc.withheldNote}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Hub Navigation */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#0B1535] uppercase">
                  <BookOpen className="h-4 w-4 text-[#1D4ED8]" />
                  <span>All 8 Library Documents</span>
                </div>
                <div className="mt-3 space-y-1.5">
                  {resourcesData.map((other) => {
                    const isCurrent = other.slug === doc.slug;
                    return (
                      <Link
                        key={other.slug}
                        href={`/resources/${other.slug}`}
                        className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-xs transition-colors ${
                          isCurrent
                            ? 'bg-[#0B1535] font-semibold text-white'
                            : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0B1535]'
                        }`}
                      >
                        <span className="truncate">
                          {other.number}. {other.title}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Readable Document Body */}
            <div className="lg:col-span-8">
              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-10 print:border-0 print:p-0 print:shadow-none">
                <div className="space-y-8">
                  {doc.sections.map((section, secIdx) => (
                    <section
                      key={`${section.heading}-${secIdx}`}
                      id={`sec-${secIdx}`}
                      className="scroll-mt-24 space-y-4 border-b border-[#F1F5F9] pb-7 last:border-b-0 last:pb-0"
                    >
                      {section.level === 1 ? (
                        <h2 className="text-xl font-bold tracking-tight text-[#0B1535] sm:text-2xl">
                          {section.heading}
                        </h2>
                      ) : (
                        <h3 className="text-base font-bold text-[#1D4ED8] sm:text-lg">
                          {section.heading}
                        </h3>
                      )}

                      <div className="space-y-3.5">
                        {section.blocks.map((block, bIdx) => renderBlock(block, bIdx))}
                      </div>
                    </section>
                  ))}
                </div>
              </div>

              {/* Next / Previous Navigation */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2 print:hidden">
                {prevDoc ? (
                  <Link
                    href={`/resources/${prevDoc.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm transition-all hover:border-[#1D4ED8]/40 hover:shadow-md"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#64748B] uppercase">
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Previous Document
                    </span>
                    <span className="mt-2 text-base font-bold text-[#0B1535] group-hover:text-[#1D4ED8]">
                      {prevDoc.number}. {prevDoc.title}
                    </span>
                  </Link>
                ) : (
                  <Link
                    href="/resources"
                    className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm transition-all hover:border-[#1D4ED8]/40 hover:shadow-md"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#64748B] uppercase">
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Back to Hub
                    </span>
                    <span className="mt-2 text-base font-bold text-[#0B1535] group-hover:text-[#1D4ED8]">
                      Eagle Tutor Academy &amp; Resources
                    </span>
                  </Link>
                )}

                {nextDoc ? (
                  <Link
                    href={`/resources/${nextDoc.slug}`}
                    className="group flex flex-col items-end justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 text-right shadow-sm transition-all hover:border-[#1D4ED8]/40 hover:shadow-md"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#64748B] uppercase">
                      Next Document
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                    <span className="mt-2 text-base font-bold text-[#0B1535] group-hover:text-[#1D4ED8]">
                      {nextDoc.number}. {nextDoc.title}
                    </span>
                  </Link>
                ) : (
                  <Link
                    href="/resources"
                    className="group flex flex-col items-end justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 text-right shadow-sm transition-all hover:border-[#1D4ED8]/40 hover:shadow-md"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#64748B] uppercase">
                      Complete Pack
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                    <span className="mt-2 text-base font-bold text-[#0B1535] group-hover:text-[#1D4ED8]">
                      Return to Resources Hub
                    </span>
                  </Link>
                )}
              </div>

              {/* Tutoring Desk Footer Strip */}
              <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:flex-row sm:items-center print:hidden">
                <div className="text-xs text-[#475569]">
                  <strong className="text-[#0B1535]">Questions about practicum approval or onboarding?</strong>{' '}
                  Contact the Eagle tutoring coordination desk.
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={`tel:${site.tutoring.phone1}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1535] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#FBBF24]" />
                    <span>{site.tutoring.phone1Display}</span>
                  </a>
                  <a
                    href={site.tutoring.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] px-4 py-2 text-xs font-semibold text-[#0B1535] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                  >
                    <Send className="h-3.5 w-3.5 text-[#1D4ED8]" />
                    <span>{site.tutoring.handle}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
