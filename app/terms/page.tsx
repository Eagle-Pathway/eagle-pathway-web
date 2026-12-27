import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Phone,
  Send,
  ShieldCheck,
  HeartHandshake,
  CheckCircle2,
  Award,
  CreditCard,
  Clock,
  Headphones,
  Scale,
  AlertCircle,
  BookOpen,
} from 'lucide-react';
import FAQ from '../components/services/FAQ';
import { site } from '../content/site';

export const metadata: Metadata = {
  title: 'Terms & Operating Policy | Eagle Tutorials Services',
  description:
    'Comprehensive operating guidelines, parent payment structure, tutor commission structure (Eagle-determined: 25% upfront commitment + 20% monthly commission, or a one-time only 50% fee), refund & replacement policy, and quality standards for Eagle Tutorials Services.',
  alternates: {
    canonical: `${site.url}/terms`,
  },
};

const parentHighlights = [
  'Parents pay Eagle Tutorials Services directly each month — no direct money handling with tutors',
  'Tutors are vetted, assigned, managed, and paid directly by Eagle Tutorials Services',
  'Free tutor replacement support whenever a family requests a tutor change',
  'Structured progress tracking and official payment receipts for parents',
];

const tutorHighlights = [
  'Transparent Commission Models: Plan 1 (25% upfront + 20% monthly) OR Plan 2 (One-time only 50% fee)',
  'Eagle Tutorials Services reserves the right to decide the commission structure (Plan 1 or Plan 2) for each job',
  'Reliable monthly earnings paid directly to you by Eagle Tutorials Services',
  'Continuous student matching, relationship support, and administrative management',
];

const policyCards = [
  {
    icon: ShieldCheck,
    title: 'Parent Payment & Replacement Guarantee',
    tag: 'For Families',
    accent: 'emerald',
    points: [
      'Parents pay Eagle Tutorials Services directly every month. Tutors are paid by Eagle Tutorials Services and do not collect payments from families.',
      'If a family requests a change or if tutoring discontinues after a paid period, Eagle Tutorials Services will provide an expert replacement tutor to ensure learning continuity.',
    ],
  },
  {
    icon: HeartHandshake,
    title: 'Tutor Commission & Job Structure',
    tag: 'For Tutors',
    accent: 'amber',
    points: [
      'Eagle Tutorials Services reserves the right to decide the applicable commission model for each tutoring placement or job:',
      'Plan 1 (Split Plan): 25% upfront commitment fee (based on agreed monthly tutoring rate) upon placement confirmation, followed by a 20% monthly service commission from monthly earnings.',
      'Plan 2 (One-Time 50% Settlement): A single one-time only 50% fee (half of the first month’s rate) upon placement confirmation, with 0% ongoing monthly commission thereafter.',
      'The commission option (Plan 1 or Plan 2) is determined by Eagle on a per-job basis prior to placement confirmation.',
    ],
  },
  {
    icon: CreditCard,
    title: 'Managed Payouts & Quality Control',
    tag: 'Payment Flow',
    accent: 'blue',
    points: [
      'Eagle Tutorials Services manages all student fee collections and disburses tutor earnings monthly.',
      'Tutors are expected to maintain strict punctuality, professional conduct, and structured lesson delivery.',
    ],
  },
  {
    icon: Clock,
    title: 'Active Referral Relationship',
    tag: 'Ongoing Terms',
    accent: 'navy',
    points: [
      'For tutors on Plan 1, the 20% monthly service commission applies for the duration of the active Eagle-referred tutoring engagement.',
      'For tutors on Plan 2 (one-time 50%), ongoing monthly payouts are disbursed at 100% net earnings with zero monthly deductions.',
      'If a tutoring arrangement ends or requires replacement, Eagle Tutorials Services coordinates the transition smoothly.',
    ],
  },
];

const parentProcess = [
  { step: '01', title: 'Request a Tutor', desc: 'Tell us your child’s grade, subjects, and location in Addis Ababa or online worldwide.' },
  { step: '02', title: 'Expert Match', desc: 'We match you with a verified, top-rated tutor within 24–48 hours.' },
  { step: '03', title: 'Pay Eagle Tutorials', desc: 'Pay Eagle Tutorials Services directly for your monthly tutoring package.' },
  { step: '04', title: 'Replacement Support', desc: 'Enjoy quality instruction with free tutor replacement if ever requested.' },
];

const tutorProcess = [
  { step: '01', title: 'Apply & Verify', desc: 'Submit academic credentials, teaching experience, and location or online preferences.' },
  { step: '02', title: 'Interview & Match', desc: 'Complete diagnostic verification and receive matching tutoring opportunities.' },
  { step: '03', title: 'Commission Assignment', desc: 'Eagle determines the commission option for each job (Plan 1: 25% + 20% monthly, or Plan 2: 50% one-time).' },
  { step: '04', title: 'Teach & Receive Earnings', desc: 'Receive prompt monthly payouts: net of 20% for Plan 1, or 100% full net earnings with Plan 2.' },
];

const codeOfConduct = [
  {
    title: 'Punctuality & Reliability',
    text: 'Tutors must arrive on time for all scheduled sessions and notify parents and Eagle Tutorials at least 6 hours prior to any unavoidable schedule adjustments.',
  },
  {
    title: 'Safety & Professional Ethics',
    text: 'Eagle Tutorials maintains zero tolerance for unsafe behavior, dishonesty, or improper conduct. Student wellbeing is our primary commitment.',
  },
  {
    title: 'Structured Lesson Delivery',
    text: 'Tutors are expected to prepare structured lesson plans, practice materials, and homework support aligned with national curricula or test requirements.',
  },
  {
    title: 'Weekly Progress Updates',
    text: 'Tutors provide structured weekly feedback to parents so families stay informed about student progress and areas for improvement.',
  },
];

const policyFaqs = [
  {
    question: 'How does monthly tutor payment work?',
    answer:
      'Parents pay Eagle Tutorials Services directly every month. Tutors are paid by Eagle Tutorials Services and do not collect payments directly from families.',
  },
  {
    question: 'Who decides the commission structure for each tutoring job?',
    answer:
      'Eagle Tutorials Services reserves the sole right to decide the commission structure for each specific job. Depending on the arrangement, Eagle assigns either Plan 1 (25% upfront commitment fee + 20% monthly service commission) or Plan 2 (a single one-time only 50% placement fee with 0% ongoing monthly deductions thereafter).',
  },
  {
    question: 'Can tutors get a refund after receiving parent contact information?',
    answer:
      'No cash refund is issued once the parent’s phone number has been sent to the tutor and communication with the parents has taken place. However, another tutoring job will be provided by Eagle Tutorials Services for that paid commission.',
  },
  {
    question: 'What happens if a parent wants to change tutors or discontinue?',
    answer:
      'If a parent requests a new tutor, Eagle Tutorials Services provides a qualified replacement tutor for the family. For tutors, in eligible situations where a parent discontinues through no fault of the tutor, Eagle Pathway provides replacement tutoring opportunities rather than cash refunds.',
  },
  {
    question: 'How quickly can a tutor be matched?',
    answer:
      'We typically match parents with qualified tutors within 24 to 48 hours depending on subject requirements, schedule, and location (onsite in Addis Ababa or online worldwide).',
  },
  {
    question: 'Can tutors work online outside Addis Ababa?',
    answer:
      'Yes. We support both in-person tutoring across Addis Ababa and live online tutoring for Ethiopian students across Ethiopia and worldwide in any country.',
  },
];

const refundPolicies = [
  {
    num: '01',
    title: 'Replacement Job Guarantee (Contact Established)',
    text: 'Once the parent’s phone number has been provided to the tutor and communication between the tutor and parent has taken place, no cash refund will be issued.',
    tail: 'However, another tutoring job will be provided by Eagle Tutorials Services for that paid commission, ensuring the tutor receives an equivalent placement opportunity.',
    highlight: 'No cash refund · Replacement job provided',
  },
  {
    num: '02',
    title: 'Parent Discontinuation & Replacement Support',
    text: 'If a parent discontinues or requests a schedule change after communication has occurred, no cash refund is provided. Instead, Eagle Pathway will support the tutor with:',
    options: [
      'A priority replacement tutoring placement with equivalent monthly earning potential, or',
      'Reassignment to another matching student family at the discretion of Eagle Pathway.',
    ],
    tail: 'Replacement opportunities are offered provided the tutor has maintained full professionalism, punctuality, and compliance with our operating standards.',
  },
  {
    num: '03',
    title: 'Tutor-Initiated Termination',
    text: 'If a tutor voluntarily ends or withdraws from a tutoring engagement before completing the agreed placement period:',
    options: [
      'No refund will be issued.',
      'A replacement placement may only be reviewed in verifiable extenuating circumstances beyond the tutor’s control (such as documented serious health issues), subject to administrative approval.',
    ],
  },
  {
    num: '04',
    title: 'Misconduct, Bypass or Performance Issues',
    text: 'Commission or placement fees will strictly NOT be refunded if a tutor:',
    options: [
      'Attempts to bypass Eagle Tutorials Services or negotiate private payment arrangements directly with parents;',
      'Engages in misconduct, dishonesty, or unprofessional behavior;',
      'Demonstrates repeated lateness or failure to attend scheduled sessions; or',
      'Delivers consistently unsatisfactory or unverified teaching performance.',
    ],
    tail: 'Tutors are required to uphold strict professional ethics, punctuality, and quality teaching standards throughout the placement.',
  },
  {
    num: '05',
    title: 'Replacement Request Window',
    text: 'Any replacement request eligible under this policy must be communicated to Eagle Pathway administration within 14 days of the affected placement event.',
    tail: 'After this 14-day window, placement files are finalized and eligibility for reassignment expires.',
    highlight: '14-day notice window',
  },
  {
    num: '06',
    title: 'Administrative Discretion',
    text: 'Eagle Pathway reserves the sole right to review all placement communications, verify parent feedback, and make final binding determinations regarding replacement eligibility.',
  },
];

const accentStyles: Record<string, { badge: string; iconBox: string }> = {
  emerald: {
    badge: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    iconBox: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80',
  },
  amber: {
    badge: 'border-amber-200 bg-amber-50 text-amber-700',
    iconBox: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200/80',
  },
  blue: {
    badge: 'border-sky-200 bg-sky-50 text-sky-700',
    iconBox: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200/80',
  },
  navy: {
    badge: 'border-blue-200 bg-blue-50 text-[#1A2B5F]',
    iconBox: 'bg-blue-50 text-[#1A2B5F] ring-1 ring-blue-200/80',
  },
};

export default function TermsPage() {
  return (
    <>
      {/* Atmospheric Navy Legal Hero */}
      <section className="relative overflow-hidden bg-[#0F1D45] pt-16 pb-20 text-white lg:pt-24 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 20%, rgba(245, 158, 11, 0.32), transparent 45%), radial-gradient(circle at 82% 20%, rgba(59, 130, 246, 0.45), transparent 45%), radial-gradient(circle at 50% 95%, rgba(16, 185, 129, 0.25), transparent 45%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="relative mx-auto flex max-w-[1380px] flex-col items-center px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/15 px-4 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-amber-300 uppercase">
            <Scale className="h-3.5 w-3.5" />
            Eagle Tutorials Services · Operating Terms
          </span>

          <h1 className="mt-6 max-w-4xl text-[clamp(2.4rem,5.4vw,4.35rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-white">
            Simple, fair &amp;{' '}
            <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-sky-300 bg-clip-text text-transparent">
              transparent policies.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Clear rules for managed monthly parent payments, Eagle-determined tutor commission structures, replacement guarantees, and quality ethics.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <a
              href={`tel:${site.tutoring.phone1}`}
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-amber-500 px-6 text-sm font-bold text-[#0F1D45] shadow-lg shadow-amber-500/20 transition-all hover:bg-amber-400"
            >
              <Phone className="h-4 w-4" />
              <span>Call {site.tutoring.phone1Display}</span>
            </a>
            <a
              href={site.tutoring.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2.5 rounded-full border border-sky-300/35 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-sky-300 hover:bg-white/15"
            >
              <Send className="h-4 w-4 text-sky-300" />
              <span>Tutoring Telegram {site.tutoring.handle}</span>
            </a>
          </div>

          <div className="mt-12 grid w-full max-w-5xl grid-cols-1 divide-y divide-white/15 overflow-hidden rounded-2xl border border-white/15 bg-white/[0.07] text-left backdrop-blur-md md:grid-cols-4 md:divide-x md:divide-y-0">
            {[
              { k: 'Parent Flow', v: 'Monthly fees paid to Eagle', color: 'text-emerald-300' },
              { k: 'Commission', v: 'Plan 1 (25%+20%) or Plan 2 (50%)', color: 'text-amber-300' },
              { k: 'Replacement', v: 'Another job provided by Eagle', color: 'text-sky-300' },
              { k: 'Request Window', v: '14 days from placement event', color: 'text-amber-200' },
            ].map((r) => (
              <div key={r.k} className="p-5">
                <div className={`font-mono text-[10px] font-semibold tracking-wider uppercase ${r.color}`}>
                  {r.k}
                </div>
                <div className="mt-1.5 text-sm font-bold text-white">{r.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two Pillars */}
      <section className="bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200/90 border-t-4 border-t-amber-500 bg-white p-7 shadow-sm">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600 ring-1 ring-amber-200/80">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#0F1D45]">For Parents &amp; Families</h2>
                  <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
                    Direct Payment to Eagle · Full Support
                  </span>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                You pay Eagle Tutorials Services directly — we manage your tutor, guarantee session quality, and coordinate replacements whenever requested.
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                {parentHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#0F1D45]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200/90 border-t-4 border-t-[#1A2B5F] bg-white p-7 shadow-sm">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#1A2B5F] ring-1 ring-blue-200/80">
                  <HeartHandshake className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#0F1D45]">For Educators &amp; Tutors</h2>
                  <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-[#1A2B5F]">
                    Eagle-Determined Plan · 25% + 20% Monthly OR One-Time 50%
                  </span>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Connect with verified families, receive scheduled monthly payouts directly from Eagle Tutorials, and grow your tutoring practice.
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                {tutorHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#0F1D45]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1A2B5F]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-slate-100 pt-4">
                <Link
                  href="/resources"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F1D45] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1A2B5F]"
                >
                  <BookOpen className="h-3.5 w-3.5 text-amber-400" />
                  <span>Read Teaching Standards &amp; Tutor Academy</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating & Payment Terms */}
      <section className="border-y border-slate-200 bg-gradient-to-b from-slate-50 to-blue-50/40 py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-white px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#1A2B5F] uppercase">
              Commission &amp; Flow
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F1D45] sm:text-4xl">
              Operating &amp; Payment Terms
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {policyCards.map((card) => {
              const IconComp = card.icon;
              const style = accentStyles[card.accent];
              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-colors hover:border-slate-300 sm:p-7"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${style.iconBox}`}>
                        <IconComp className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-bold text-[#0F1D45]">{card.title}</h3>
                    </div>
                    <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${style.badge}`}>
                      {card.tag}
                    </span>
                  </div>
                  <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-600">
                    {card.points.map((pt, i) => (
                      <p key={i}>{pt}</p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Refund & Replacement Policy */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-amber-700 uppercase">
                Fairness &amp; Replacement
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F1D45] sm:text-4xl">
                Refund &amp; Replacement Policy
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Our refund and replacement rules govern every Eagle Tutorials placement transparently for both families and educators.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-2.5 text-xs font-semibold text-amber-900">
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
              <span>Replacement jobs provided within 14-day window</span>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {refundPolicies.map((policy) => (
              <div
                key={policy.num}
                className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC]/70 p-6 transition-colors hover:border-blue-200 hover:bg-white sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3.5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F1D45] font-mono text-xs font-bold text-amber-300">
                      {policy.num}
                    </span>
                    <h3 className="text-lg font-bold text-[#0F1D45]">{policy.title}</h3>
                  </div>
                  {policy.highlight && (
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-800 uppercase">
                      {policy.highlight}
                    </span>
                  )}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">{policy.text}</p>
                {policy.options && (
                  <ul className="mt-3 space-y-2">
                    {policy.options.map((opt) => (
                      <li key={opt} className="flex items-start gap-2 text-xs text-[#0F1D45] sm:text-sm">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                        <span>{opt}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {policy.tail && (
                  <p className="mt-3 text-xs leading-relaxed text-slate-500 sm:text-sm">
                    {policy.tail}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parent & Tutor Journeys (Rich Navy Band) */}
      <section className="relative overflow-hidden bg-[#0F1D45] py-16 text-white lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 12% 30%, rgba(245, 158, 11, 0.28), transparent 45%), radial-gradient(circle at 88% 75%, rgba(59, 130, 246, 0.35), transparent 45%)',
          }}
        />
        <div className="relative mx-auto max-w-[1380px] space-y-12 px-4 sm:px-6 lg:px-8">
          <div>
            <span className="inline-flex items-center rounded-full border border-amber-400/35 bg-amber-400/15 px-3 py-1 font-mono text-[11px] font-semibold text-amber-300 uppercase">
              Journey 01 · Families
            </span>
            <h3 className="mt-2 text-2xl font-bold text-white">For Parents</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {parentProcess.map((p) => (
                <div
                  key={p.step}
                  className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm transition-colors hover:border-amber-300/50 hover:bg-white/[0.1]"
                >
                  <span className="font-mono text-xs font-bold text-amber-300">STEP {p.step}</span>
                  <h4 className="mt-2 text-base font-bold text-white">{p.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="inline-flex items-center rounded-full border border-sky-400/35 bg-sky-400/15 px-3 py-1 font-mono text-[11px] font-semibold text-sky-300 uppercase">
              Journey 02 · Educators
            </span>
            <h3 className="mt-2 text-2xl font-bold text-white">For Tutors</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {tutorProcess.map((t) => (
                <div
                  key={t.step}
                  className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm transition-colors hover:border-sky-300/50 hover:bg-white/[0.1]"
                >
                  <span className="font-mono text-xs font-bold text-sky-300">STEP {t.step}</span>
                  <h4 className="mt-2 text-base font-bold text-white">{t.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Code of Conduct */}
      <section className="bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-emerald-700 uppercase">
              Standards
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F1D45] sm:text-4xl">
              Tutor Code of Conduct
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {codeOfConduct.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-colors hover:border-blue-200"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                      idx % 2 === 0
                        ? 'bg-amber-50 text-amber-600 ring-1 ring-amber-200/80'
                        : 'bg-blue-50 text-[#1A2B5F] ring-1 ring-blue-200/80'
                    }`}
                  >
                    <Award className="h-4 w-4" />
                  </div>
                  <h3 className="text-base font-bold text-[#0F1D45]">{item.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs + Direct Support */}
      <section className="border-t border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#1A2B5F] uppercase">
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F1D45] sm:text-4xl">
              Common Policy Questions
            </h2>
          </div>
          <FAQ questions={policyFaqs} />

          <div className="relative mt-14 overflow-hidden rounded-3xl bg-[#0F1D45] p-8 text-center text-white shadow-xl sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 20% 20%, rgba(245, 158, 11, 0.35), transparent 45%), radial-gradient(circle at 80% 80%, rgba(59, 130, 246, 0.45), transparent 50%)',
              }}
            />
            <div className="relative">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/35 bg-amber-400/15 text-amber-300">
                <Headphones className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-2xl font-bold text-white">
                Need Clarification or Placement Support?
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
                Our operations team is ready to help families and tutors with matching, replacement requests, or payout verification.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3.5">
                <a
                  href={`tel:${site.tutoring.phone1}`}
                  className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-sm font-bold text-[#0F1D45] shadow-lg shadow-amber-500/20 transition-all hover:bg-amber-400"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {site.tutoring.phone1Display}</span>
                </a>
                <a
                  href={site.tutoring.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-sky-300/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-sky-300 hover:bg-white/20"
                >
                  <Send className="h-4 w-4 text-sky-300" />
                  <span>Telegram: {site.tutoring.handle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
