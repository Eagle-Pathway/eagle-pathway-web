import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, GraduationCap } from 'lucide-react';
import Icon from '../components/Icon';
import ServiceCard from '../components/services/ServiceCard';
import DestinationCard, { type DestinationRegion } from '../components/services/DestinationCard';
import MentorshipCard from '../components/services/MentorshipCard';
import ProcessTimeline from '../components/services/ProcessTimeline';
import FAQ from '../components/services/FAQ';
import AmbientVideoLayer from '../components/AmbientVideoLayer';
import { site } from '../content/site';

export const metadata: Metadata = {
  title: 'Services | Eagle Pathway — Scholarship & Tutoring Guidance',
  description:
    'From university selection and SAT/IELTS tutoring to scholarship applications and visa preparation, Eagle Pathway provides strategic guidance to help Ethiopian and African students achieve their international education goals.',
  alternates: {
    canonical: `${site.url}/services`,
  },
};

export default function ServicesPage() {
  const advisoryServices = [
    {
      title: 'University & Scholarship Strategy Consultation',
      icon: 'target',
      description:
        'A personalized consultation analyzing your academic background, goals, and opportunities to create a realistic study-abroad roadmap.',
      includes: ['Profile evaluation', 'Suitable countries analysis', 'Scholarship direction', 'Application roadmap'],
      bestFor: "Students who don't know where to start.",
    },
    {
      title: 'University Research & Selection',
      icon: 'building',
      description:
        'We research universities matching your GPA, intended major, budget, and active scholarship cycles.',
      includes: ['University shortlist', 'Program matching', 'Admission requirements', 'Funding opportunities'],
      bestFor: 'Students narrowing down target schools.',
    },
    {
      title: 'Application Document Support',
      icon: 'fileEdit',
      description:
        'Editorial support crafting admissions-ready personal statements, motivation letters, and academic CVs.',
      includes: ['CV improvement', 'Motivation letter', 'Personal statement', 'Reference structure'],
      bestFor: 'Applicants wanting stronger essays.',
    },
    {
      title: 'One-to-One Mentorship',
      icon: 'user',
      description:
        'Consistent personal guidance throughout your complete application timeline.',
      includes: ['Weekly meetings', 'Application planning', 'Progress tracking', 'Strategy adjustments'],
      bestFor: 'Students seeking weekly accountability.',
    },
    {
      title: 'Full Application Management',
      icon: 'star',
      description:
        'Complete coordinated execution from university research until final submission.',
      includes: ['University applications', 'Scholarship applications', 'Document preparation', 'Deadline management'],
      bestFor: 'Applicants wanting end-to-end oversight.',
    },
    {
      title: 'Embassy & Visa Preparation',
      icon: 'plane',
      description:
        'Structured preparation for your student visa application and embassy interview.',
      includes: ['Interview preparation', 'Mock Q&A sessions', 'Document checklist', 'Financial proof review'],
      bestFor: 'Admitted students preparing to travel.',
    },
    {
      title: 'English Test Preparation',
      icon: 'penTool',
      description:
        'Targeted coaching for IELTS, TOEFL, and Duolingo English proficiency requirements.',
      includes: ['IELTS Academic prep', 'TOEFL iBT coaching', 'Duolingo readiness', 'Timed diagnostics'],
      bestFor: 'Applicants needing stronger test bands.',
    },
    {
      title: 'Recommendation Letter Strategy',
      icon: 'fileEdit',
      description:
        'Structured achievement briefs so referees write clear, specific letters aligned with university rubrics.',
      includes: ['Achievement framing', 'Referees brief', 'University alignment', 'Quality review'],
      bestFor: 'Grad & research applicants.',
    },
    {
      title: 'High School Scholarship Guidance',
      icon: 'graduation',
      description:
        'Support for secondary school students targeting global high school scholarships and exchange programs.',
      includes: ['Profile building', 'Extracurricular framing', 'Essay coaching', 'Interview readiness'],
      bestFor: 'Ambitious high school learners.',
    },
  ];

  const destinations: Array<{
    country: string;
    region: DestinationRegion;
    description: string;
  }> = [
    { country: 'Europe', region: 'eu', description: 'Regional scholarships, government grants, and low-tuition pathways across Germany & Italy.' },
    { country: 'North America', region: 'na', description: 'Graduate programs, assistantships, and merit scholarships in Canada & the USA.' },
    { country: 'Asia', region: 'asia', description: 'Fully funded government (CSC / MEXT) and university awards in China, South Korea & Japan.' },
    { country: 'Middle East', region: 'me', description: 'Fully funded research scholarships and undergraduate grants in UAE, Qatar & Saudi Arabia.' },
    { country: 'Oceania', region: 'oc', description: 'Graduate research funding and merit pathways in Australia & New Zealand.' },
    { country: 'Global Online', region: 'online', description: 'Accredited, flexible remote degrees paired with career & scholarship advising.' },
  ];

  const mentorships = [
    {
      type: 'Private' as const,
      description: 'Personalized one-on-one guidance for students seeking dedicated execution support.',
      includes: ['University research', 'Application strategy', 'Document review', 'Scholarship guidance', 'Visa preparation'],
      ctaText: 'Enroll in Private Track',
    },
    {
      type: 'Group' as const,
      description: 'Collaborative cohort program with structured scholarship workshops & live Q&A.',
      includes: ['Scholarship training', 'Application workshops', 'University research', 'Weekly live Q&A sessions'],
      ctaText: 'Join Scholarship Bootcamp',
      isPopular: true,
    },
  ];

  const processSteps = [
    { num: '01', title: 'Profile Assessment', description: 'We analyze your academic history, test readiness, and target countries.' },
    { num: '02', title: 'Strategy Development', description: 'We lock in your university shortlist and scholarship deadlines.' },
    { num: '03', title: 'Document Building', description: 'Essays, CVs, and reference dossiers refined over structured iterations.' },
    { num: '04', title: 'Submission & Visa', description: 'Final audits before submission plus post-offer embassy interview prep.' },
  ];

  const faqs = [
    {
      question: 'Do you guarantee admission or scholarships?',
      answer: 'No ethical agency can guarantee outcomes—universities and scholarship boards decide independently. We maximize quality, fit, and submission precision.',
    },
    {
      question: 'Who can apply?',
      answer: "Students from Ethiopia and across Africa (plus diaspora students worldwide) applying for undergraduate, master's, PhD, and funded programs.",
    },
    {
      question: 'Do you help with visa preparation?',
      answer: 'Yes. We provide complete financial dossier checks, document verification checklists, and mock embassy interviews.',
    },
  ];

  const servicesJsonLd = {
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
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
            <span className="h-2 w-2 rounded-full bg-[#059669]" />
            Global Admissions &amp; Academic Advisory
          </span>

          <h1 className="mt-6 max-w-4xl text-[clamp(2.4rem,5.4vw,4.35rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#0B1535]">
            Structured pathways to{' '}
            <span className="bg-gradient-to-r from-[#1D4ED8] via-[#0B1535] to-[#059669] bg-clip-text text-transparent">
              global university admissions.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            From university shortlisting and scholarship applications to embassy preparation, every engagement follows clear milestones built for Ethiopian and African applicants.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="https://forms.gle/eUrPE13Gt2GL4D3y9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0B1535] px-6 text-sm font-semibold text-white shadow-lg shadow-[#0B1535]/15 transition-all hover:bg-[#1D4ED8]"
            >
              <span>Scholarship Bootcamp</span>
              <ArrowUpRight className="h-4 w-4 text-[#F59E0B]" />
            </a>
            <a
              href="https://forms.gle/NL2oB6mHHUscnZo9A"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#CBD5E1] bg-white/90 px-6 text-sm font-semibold text-[#0B1535] backdrop-blur-sm transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <span>Apply with Us</span>
              <ArrowUpRight className="h-4 w-4 text-[#1D4ED8]" />
            </a>
          </div>

          <div className="mt-12 grid w-full max-w-5xl grid-cols-1 divide-y divide-[#E2E8F0] overflow-hidden rounded-2xl border border-[#1D4ED8]/15 bg-white/90 text-left shadow-sm backdrop-blur-md md:grid-cols-4 md:divide-x md:divide-y-0">
            {[
              { k: '01 · 2027 Intake', v: 'China (CSC), Italy (DSU) & Germany', color: 'text-[#1D4ED8]' },
              { k: '02 · Documents', v: 'SOP, Motivation Letters & CVs', color: 'text-[#D97706]' },
              { k: '03 · Tracking', v: 'Weekly Portal & Parent Updates', color: 'text-[#059669]' },
              { k: '04 · Tutoring', v: 'Hotline (+251 985 705 712)', color: 'text-[#0B1535]' },
            ].map((row) => (
              <div key={row.k} className="p-5">
                <div className={`font-mono text-[10px] font-bold uppercase ${row.color}`}>
                  {row.k}
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#0B1535]">{row.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Companion Card for Tutoring + Balanced 3x3 Advisory Grid */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="relative mb-12 flex flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-[#1D4ED8]/25 bg-[#0B1535] p-6 text-white shadow-xl sm:p-8 lg:flex-row lg:items-center">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-20 -right-12 h-64 w-64 rounded-full bg-[#1D4ED8]/35 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-64 rounded-full bg-[#F59E0B]/20 blur-3xl"
            />

            <div className="relative flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#F59E0B]/30 bg-[#F59E0B]/15 text-[#F59E0B]">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#F59E0B] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
                  Academic Foundation Track
                </span>
                <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                  1-on-1 Academic Tutoring &amp; Home Tutors
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
                  Vetted private tutors in-person across Addis Ababa and live online worldwide for KG–12, National Exams, Cambridge IGCSE, SAT, and IELTS.
                </p>
              </div>
            </div>
            <Link
              href="/tutoring"
              className="relative inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0B1535] shadow-md transition-all hover:bg-[#F59E0B] hover:text-[#0B1535]"
            >
              <span>Explore Tutoring Desk</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1D4ED8]/20 bg-[#EFF6FF] px-3.5 py-1 font-mono text-[11px] font-semibold text-[#1D4ED8] uppercase">
              Advisory Services
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B1535] sm:text-4xl">
              Choose the support level that matches your journey.
            </h2>
          </div>

          {/* Balanced 3x3 grid (9 items, ZERO orphan cards) */}
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {advisoryServices.map((svc, i) => (
              <ServiceCard
                key={svc.title}
                {...svc}
                index={String(i + 1).padStart(2, '0')}
                icon={<Icon name={svc.icon} size={20} />}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3.5 py-1 font-mono text-[11px] font-semibold text-[#059669] uppercase">
              Destinations
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B1535] sm:text-4xl">
              Scholarship Regions We Target
            </h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((dest) => (
              <DestinationCard key={dest.country} {...dest} />
            ))}
          </div>
        </div>
      </section>

      {/* Mentorship Tracks — Rich Royal Sapphire Mesh + Motion Video */}
      <section className="relative overflow-hidden bg-[#0B1535] py-16 text-white lg:py-20">
        <AmbientVideoLayer opacityClass="opacity-45" />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#1D4ED8]/30 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-[#F59E0B]/18 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-semibold tracking-wider text-[#F59E0B] uppercase">
              Mentorship Cohorts
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Choose Private 1-on-1 or Group Bootcamp
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {mentorships.map((mentor) => (
              <MentorshipCard key={mentor.type} {...mentor} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/30 bg-[#FFFBEB] px-3.5 py-1 font-mono text-[11px] font-semibold text-[#B45309] uppercase">
              Process
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B1535] sm:text-4xl">
              How Our Advisory Workflow Runs
            </h2>
          </div>
          <div className="mt-10">
            <ProcessTimeline steps={processSteps} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-20">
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
