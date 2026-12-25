import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Icon from '../components/Icon';
import AmbientVideoLayer from '../components/AmbientVideoLayer';
import { stats, site } from '../content/site';

export const metadata: Metadata = {
  title: 'About Us | Eagle Pathway — EdTech & Global Mobility in Ethiopia',
  description:
    'EaglePathway Education is an EdTech and global mobility company empowering Ethiopian and African learners through academic tutoring, AI technology, and international scholarship guidance.',
  alternates: {
    canonical: `${site.url}/about`,
  },
};

const coreValues = [
  {
    icon: 'trophy',
    title: 'Excellence',
    description: 'We hold ourselves to the highest standards in teaching, technology, and service.',
  },
  {
    icon: 'handshake',
    title: 'Integrity',
    description: 'We operate with honesty, transparency, and accountability in every engagement.',
  },
  {
    icon: 'lightbulb',
    title: 'Innovation',
    description: 'We continuously develop modern, technology-powered educational solutions.',
  },
  {
    icon: 'graduation',
    title: 'Student First',
    description: 'Every decision we make begins with the success and wellbeing of our students.',
  },
  {
    icon: 'globe',
    title: 'Accessibility',
    description: 'Quality education and mentorship within reach of learners locally and abroad.',
  },
  {
    icon: 'bookmarked',
    title: 'Lifelong Learning',
    description: 'We support academic and professional growth long after graduation.',
  },
  {
    icon: 'plane',
    title: 'Global Citizenship',
    description: 'Preparing students to thrive across leading institutions worldwide.',
  },
  {
    icon: 'tracking',
    title: 'Accountability',
    description: 'Weekly milestones giving students and parents complete visibility.',
  },
];

const divisions = [
  {
    number: '01',
    title: 'EaglePathway Learning',
    subtitle: 'Building Academic Excellence',
    accent: 'cobalt',
    description:
      'Supporting learners at every stage — from Early Childhood Education through Senior Secondary — with personalized tutoring, structured mentoring, and a connected learning platform.',
    items: [
      'One-to-one, small-group, and live online tutoring',
      'National examination preparation',
      'Digital learning platform with practice questions',
      'Performance analytics and parent reporting',
    ],
  },
  {
    number: '02',
    title: 'EaglePathway Global',
    subtitle: 'Connecting Students with Global Opportunities',
    accent: 'amber',
    description:
      'Preparing students to compete for and succeed in international opportunities — from university admissions to visa support and arrival orientation.',
    items: [
      'University selection and application support',
      'Scholarship strategy and essay coaching',
      'Visa guidance and documentation support',
      'Pre-departure orientation and arrival support',
    ],
  },
  {
    number: '03',
    title: 'EaglePathway Opportunities',
    subtitle: 'Discovering the Next Opportunity',
    accent: 'emerald',
    description:
      'Using intelligent matching to connect learners with scholarships, fellowships, internships, and programmes aligned with their profile and goals.',
    items: [
      'Scholarships, fellowships, and exchange programmes',
      'University admissions and summer schools',
      'Internships, competitions, and conferences',
      'Research, leadership, and volunteer opportunities',
    ],
  },
];

const techFeatures = [
  {
    icon: 'user',
    title: 'Lifelong Student Profile',
    description:
      'Every learner maintains one evolving academic record from primary school through international university placement.',
  },
  {
    icon: 'bot',
    title: 'AI Learning Assistant',
    description:
      'Ask questions, receive step-by-step explanations, generate quizzes, practice exams, and refine essays anytime.',
  },
  {
    icon: 'target',
    title: 'Opportunity Matching',
    description:
      'Structured recommendations highlighting scholarships, fellowships, and universities aligned with each student profile.',
  },
  {
    icon: 'barChart',
    title: 'Student Dashboard',
    description:
      'Unified tracking of milestones, assignments, attendance, mock scores, and certificates.',
  },
];

const impactGoals = [
  { value: '500K+', label: 'Learners to support', sub: 'Across all services by 2035' },
  { value: 'Nationwide', label: 'School partnerships', sub: 'Across Ethiopia' },
  { value: 'Global', label: 'Diaspora reach', sub: 'Online tutoring everywhere' },
  { value: '#1', label: 'AI-powered platform', sub: 'Built for African scholars' },
];

const statAccents = ['text-[#1D4ED8]', 'text-[#D97706]', 'text-[#059669]', 'text-[#0B1535]'];

const valuePalettes = [
  'bg-[#EFF6FF] text-[#1D4ED8] border-[#1D4ED8]/20',
  'bg-[#FFFBEB] text-[#D97706] border-[#F59E0B]/25',
  'bg-[#ECFDF5] text-[#059669] border-[#059669]/20',
  'bg-[#EEF2FF] text-[#0B1535] border-[#0B1535]/20',
];

export default function AboutPage() {
  return (
    <>
      {/* Soft Atmospheric Mesh Hero */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] pt-14 pb-16 lg:pt-20 lg:pb-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#1D4ED8]/14 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-16 right-0 h-80 w-80 rounded-full bg-[#F59E0B]/16 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 left-1/2 h-80 w-96 -translate-x-1/2 rounded-full bg-[#059669]/12 blur-3xl"
        />
        <div aria-hidden className="bg-dot-field pointer-events-none absolute inset-0 opacity-55" />

        <div className="relative mx-auto flex max-w-[1380px] flex-col items-center px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#1D4ED8]/20 bg-white/90 px-4 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#0B1535] uppercase shadow-xs backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
            About EaglePathway · Est. 2019 · Addis Ababa
          </span>

          <h1 className="mt-6 max-w-4xl text-[clamp(2.4rem,5.4vw,4.35rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#0B1535]">
            Empowering every learner.{' '}
            <span className="bg-gradient-to-r from-[#1D4ED8] via-[#0B1535] to-[#059669] bg-clip-text text-transparent">
              Connecting every opportunity.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            An education technology and global mobility company guiding Ethiopian and African students from local classrooms to international universities and scholarships.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/services"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0B1535] px-6 text-sm font-semibold text-white shadow-lg shadow-[#0B1535]/15 transition-all hover:bg-[#1D4ED8]"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-4 w-4 text-[#F59E0B]" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#CBD5E1] bg-white/90 px-6 text-sm font-semibold text-[#0B1535] backdrop-blur-sm transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <span>Contact Us</span>
            </Link>
          </div>

          <div className="mt-12 grid w-full max-w-5xl grid-cols-2 divide-x divide-y divide-[#E2E8F0] overflow-hidden rounded-2xl border border-[#1D4ED8]/15 bg-white/90 text-left shadow-sm backdrop-blur-md md:grid-cols-4 md:divide-y-0">
            {stats.map((s, idx) => (
              <div key={s.label} className="p-5 sm:p-6">
                <div className={`font-mono text-[10px] font-bold ${statAccents[idx % statAccents.length]}`}>
                  0{idx + 1} / VERIFIED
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

      {/* Story + Vision / Mission / Purpose */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1D4ED8]/20 bg-[#EFF6FF] px-3.5 py-1 font-mono text-[11px] font-semibold text-[#1D4ED8] uppercase">
                Our Mission
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B1535]">
                Talent is everywhere. Opportunity should be too.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
                Every year, thousands of capable students fall short of their potential—not for lack of ability, but for lack of structured instruction, guidance, and clear global admissions data.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                We bring personalized tutoring, digital tracking technology, and international advisory together in a single ecosystem supporting learners locally and across the diaspora.
              </p>
            </div>

            <div className="grid gap-4 lg:col-span-7 md:grid-cols-3">
              {[
                {
                  idx: '01',
                  label: 'Vision',
                  bar: 'bg-[#1D4ED8]',
                  badge: 'text-[#1D4ED8] bg-[#EFF6FF]',
                  text: "To become Africa's trusted education technology and global opportunity platform enabling learners to compete globally.",
                },
                {
                  idx: '02',
                  label: 'Mission',
                  bar: 'bg-[#F59E0B]',
                  badge: 'text-[#D97706] bg-[#FFFBEB]',
                  text: 'Empower learners through individualized tutoring, mentorship, and transparent international admissions support.',
                },
                {
                  idx: '03',
                  label: 'Purpose',
                  bar: 'bg-[#059669]',
                  badge: 'text-[#059669] bg-[#ECFDF5]',
                  text: 'Ensure ambitious learners regardless of background have clear guidance toward world-class academic outcomes.',
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#1D4ED8]/30 hover:bg-white hover:shadow-md"
                >
                  <div className={`absolute inset-x-0 top-0 h-1 ${item.bar}`} />
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] pt-1 pb-3">
                    <span className="font-bold text-[#0B1535]">{item.label}</span>
                    <span className={`rounded-full px-2 py-0.5 font-mono text-xs font-bold ${item.badge}`}>
                      {item.idx}
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#475569] sm:text-sm">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Three Integrated Divisions */}
      <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/30 bg-[#FFFBEB] px-3.5 py-1 font-mono text-[11px] font-semibold text-[#B45309] uppercase">
              Our Ecosystem
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B1535] sm:text-4xl">
              Three Integrated Divisions
            </h2>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {divisions.map((div) => {
              const barColor =
                div.accent === 'cobalt'
                  ? 'bg-[#1D4ED8]'
                  : div.accent === 'amber'
                    ? 'bg-[#F59E0B]'
                    : 'bg-[#059669]';
              const numBadge =
                div.accent === 'cobalt'
                  ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                  : div.accent === 'amber'
                    ? 'bg-[#FFFBEB] text-[#D97706]'
                    : 'bg-[#ECFDF5] text-[#059669]';

              return (
                <div
                  key={div.number}
                  className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#1D4ED8]/35 hover:shadow-md"
                >
                  <div className={`absolute inset-x-0 top-0 h-1 ${barColor}`} />
                  <div>
                    <div className="flex items-center justify-between border-b border-[#E2E8F0] pt-1 pb-3">
                      <span className="font-mono text-[11px] font-semibold text-[#64748B] uppercase">
                        {div.subtitle}
                      </span>
                      <span className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-bold ${numBadge}`}>
                        {div.number}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-[#0B1535]">{div.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {div.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-[#E2E8F0] pt-4">
                    {div.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-[#334155]">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#059669]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Platform Technology */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3.5 py-1 font-mono text-[11px] font-semibold text-[#059669] uppercase">
              Platform
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B1535] sm:text-4xl">
              Technology at the Core
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {techFeatures.map((feat, idx) => (
              <div
                key={feat.title}
                className="flex items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-all hover:border-[#1D4ED8]/35 hover:bg-white hover:shadow-md"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
                    valuePalettes[idx % valuePalettes.length]
                  }`}
                >
                  <Icon name={feat.icon} size={22} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold text-[#1D4ED8]">
                      0{idx + 1}
                    </span>
                    <h3 className="text-base font-bold text-[#0B1535]">{feat.title}</h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    {feat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1D4ED8]/20 bg-[#EFF6FF] px-3.5 py-1 font-mono text-[11px] font-semibold text-[#1D4ED8] uppercase">
              Principles
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B1535] sm:text-4xl">
              Our Core Values
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((v, i) => (
              <div
                key={v.title}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#1D4ED8]/35 hover:shadow-md"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                    valuePalettes[i % valuePalettes.length]
                  }`}
                >
                  <Icon name={v.icon} size={18} />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#0B1535]">{v.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Horizon 2035 & Promise — Rich Royal Sapphire Mesh */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[#1D4ED8]/30 bg-[#0B1535] p-8 text-white shadow-xl sm:p-12">
            <AmbientVideoLayer opacityClass="opacity-45" />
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

            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-[#F59E0B] uppercase">
                  Horizon 2035 · Our Promise
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
                  Built for long-term student outcomes.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  From a child&apos;s first home lesson in Addis Ababa or abroad to graduation from a global university, we combine real human accountability with practical software.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {['Learn', 'Grow', 'Connect', 'Succeed Globally'].map((word) => (
                    <span
                      key={word}
                      className="rounded-full border border-[#F59E0B]/35 bg-[#F59E0B]/12 px-3.5 py-1 font-mono text-[11px] font-semibold text-[#FCD34D]"
                    >
                      {word}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:col-span-6">
                {impactGoals.map((g, i) => (
                  <div
                    key={g.label}
                    className="rounded-2xl border border-white/12 bg-white/[0.06] p-5 backdrop-blur-md"
                  >
                    <div
                      className={`font-[family-name:var(--font-display)] text-2xl font-bold tabular-nums ${
                        i === 0
                          ? 'text-[#F59E0B]'
                          : i === 1
                            ? 'text-[#93C5FD]'
                            : i === 2
                              ? 'text-[#34D399]'
                              : 'text-white'
                      }`}
                    >
                      {g.value}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-white">{g.label}</div>
                    <div className="mt-0.5 text-[11px] text-slate-300">{g.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
