import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Phone,
  Send,
  CheckCircle2,
  ShieldCheck,
  Zap,
  LineChart,
  BookOpen,
  Award,
  Languages,
  MapPin,
  BookOpenCheck,
  ArrowUpRight,
  Globe2,
} from 'lucide-react';
import FAQ from '../components/services/FAQ';
import AmbientVideoLayer from '../components/AmbientVideoLayer';
import { site } from '../content/site';

export const metadata: Metadata = {
  title: 'Top Tutoring Services in Ethiopia & Addis Ababa | Private & Home Tutors | Eagle Pathway',
  description:
    'Best private tutoring services in Ethiopia, Addis Ababa, and online worldwide (የአስጠኚ አገልግሎት እና የቤት ቱቶሪያል). Vetted 1-on-1 home & online tutors for KG–Grade 12, National Exams, SAT, and IELTS. Fast 48h tutor matching.',
  keywords: [
    'Tutoring services in ethiopia',
    'Tutoring Addis Ababa',
    'Private tutors Ethiopia',
    'Home tutors Addis Ababa',
    'Online tutoring Ethiopia',
    'Ethiopian diaspora tutoring',
    'Best tutoring agency Addis Ababa',
    'የአስጠኚ አገልግሎት አዲስ አበባ',
    'የቤት አስጠኚዎች',
    'ቱቶሪያል አዲስ አበባ',
    'Astegniwoch Addis Ababa',
    'Ethiopia tutors and tutorial services',
    'SAT tutors Ethiopia',
    'IELTS tutoring Addis Ababa',
    'IGCSE tutors Ethiopia',
    'Cambridge tutors Addis Ababa',
    'Grade 12 national exam tutoring Ethiopia',
    'Eagle Pathway Tutoring',
  ],
  alternates: {
    canonical: `${site.url}/tutoring`,
  },
  openGraph: {
    title: 'Top Tutoring Services in Ethiopia & Addis Ababa | Eagle Pathway',
    description:
      'Expert 1-on-1 private home tutoring in Addis Ababa and online tutoring worldwide for Ethiopian and international students.',
    url: `${site.url}/tutoring`,
    type: 'website',
    images: [{ url: '/og.png?v=2', width: 1200, height: 630, alt: 'Eagle Pathway Tutoring' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Top Tutoring Services in Ethiopia & Addis Ababa | Eagle Pathway',
    description:
      'Expert 1-on-1 private home tutoring in Addis Ababa and online tutoring worldwide for Ethiopian and international students.',
    images: ['/og.png?v=2'],
  },
};

export default function TutoringPage() {
  const tutoringFaqs = [
    {
      question: 'Where can I find private or online tutoring in Ethiopia and abroad?',
      answer:
        'You can find verified private and online tutors through Eagle Pathway. We operate across all sub-cities in Addis Ababa (Bole, CMC, Sarbet, Kazanchis, Old Airport, Ayat, etc.) for in-person home tutoring, and provide live interactive 1-on-1 online tutoring for Ethiopian students across regional Ethiopia and abroad in any country worldwide (USA, Canada, UK, Europe, Middle East, Australia, etc.).',
    },
    {
      question: 'How much do tutoring services cost in Addis Ababa and online?',
      answer:
        'Rates depend on grade level (KG–8, Grade 9–12, or International/SAT/IELTS test prep), weekly session frequency, and whether sessions are in-person or online. Call our hotline at +251 985 705 712 for a transparent quote.',
    },
    {
      question: 'How fast can you match a tutor with my child?',
      answer:
        'We typically match students with a verified, background-checked tutor within 24 to 48 hours after assessing grade level, subjects, curriculum (National, Cambridge, American, IB), and schedule.',
    },
    {
      question: 'What curriculums and subjects do Eagle Pathway tutors cover?',
      answer:
        'Our vetted tutors cover the Ethiopian National Curriculum (KG–12, Grade 6, 8, and 12 national exams), Cambridge / IGCSE / A-Levels, American Curriculum, International Baccalaureate (IB), plus Digital SAT, IELTS, TOEFL, and Duolingo.',
    },
    {
      question: 'How are Eagle Pathway tutors vetted and selected?',
      answer:
        'Tutors undergo academic verification (graduates and top performers from premier universities), subject testing, background checks, and pedagogy screening.',
    },
    {
      question: 'Do parents receive regular progress updates?',
      answer:
        'Yes. Parents receive weekly updates detailing covered chapters, homework completion, quiz progress, and focus areas.',
    },
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': ['EducationalOrganization', 'LocalBusiness'],
      name: `${site.name} Tutoring Services`,
      alternateName: [
        'Eagle Pathway Tutorial Services',
        'የአስጠኚ አገልግሎት አዲስ አበባ',
        'የቤት አስጠኚዎች Eagle Pathway',
      ],
      description:
        'Premier private and home tutoring agency in Addis Ababa, Ethiopia and online worldwide. Vetted 1-on-1 tutors for KG-12, SAT, IELTS, and national exams.',
      url: `${site.url}/tutoring`,
      telephone: site.tutoring.phone1,
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'City Square Mall, 7th Floor, Office No. 702',
        addressLocality: 'Addis Ababa',
        addressRegion: 'Addis Ababa',
        addressCountry: 'ET',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 9.0108,
        longitude: 38.7613,
      },
      areaServed: [
        { '@type': 'City', name: 'Addis Ababa' },
        { '@type': 'Country', name: 'Ethiopia' },
      ],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '08:00',
          closes: '20:00',
        },
      ],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '180',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: tutoringFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ];

  const programs = [
    {
      idx: '01',
      title: 'KG & Primary School Tutoring',
      badge: 'KG – Grade 8',
      icon: BookOpen,
      accent: 'cobalt',
      desc: 'Foundational reading, writing, arithmetic, and homework support designed to build lasting confidence early on.',
      points: [
        'Math, English, Science & Amharic foundation',
        'Homework guidance & daily study habits',
        'Patient, engaging, verified tutors',
        'Grade 6 & Grade 8 Ministry Exam preparation',
      ],
      popular: false,
    },
    {
      idx: '02',
      title: 'High School & National Exams (9–12)',
      badge: 'Grade 9 – 12',
      icon: Award,
      accent: 'amber',
      desc: 'Intensive subject mastery in STEM and Social Sciences to excel in school and Grade 12 National Exams.',
      points: [
        'Advanced Mathematics & Calculus',
        'Physics, Chemistry & Biology problem solving',
        'Ethiopian University Entrance Exam prep',
        'Chapter quizzes & past-exam analytics',
      ],
      popular: true,
    },
    {
      idx: '03',
      title: 'International Curricula (Cambridge & IB)',
      badge: 'IGCSE / A-Levels / AP',
      icon: BookOpenCheck,
      accent: 'emerald',
      desc: 'Specialized tutors trained in international standards for students in international schools in Ethiopia and abroad.',
      points: [
        'Cambridge IGCSE & A-Levels mastery',
        'American Curriculum & AP Courses',
        'International Baccalaureate (IB) support',
        'Past paper drills with official mark schemes',
      ],
      popular: false,
    },
    {
      idx: '04',
      title: 'SAT, IELTS & English Test Prep',
      badge: 'High-Stakes Exams',
      icon: Languages,
      accent: 'sapphire',
      desc: 'Structured diagnostics, proven tactics, and mock exams for scholarship-qualifying test scores.',
      points: [
        'Digital SAT (Math + Reading & Writing)',
        'IELTS Academic & General (Target Band 7.5+)',
        'TOEFL iBT & Duolingo English Test',
        'Timing drills and essay critiques',
      ],
      popular: false,
    },
  ];

  const neighborhoods = [
    'Bole & Rwanda',
    'Sarbet & Old Airport',
    'CMC & Ayat',
    'Kazanchis & Bambis',
    'Megenagna & Gerji',
    'Summit & Signal',
    'Piazza & Arat Kilo',
    'Lebu & Jomo',
    'Online Worldwide (USA, Canada, UK, Europe, Middle East & Australia)',
  ];

  const trustPillars = [
    { icon: ShieldCheck, label: 'Background Checked', sub: 'Academic & ID vetted', color: 'text-[#1D4ED8] bg-[#EFF6FF]' },
    { icon: Zap, label: '48-Hour Match', sub: 'Fast specialist assignment', color: 'text-[#D97706] bg-[#FFFBEB]' },
    { icon: LineChart, label: 'Weekly Reports', sub: 'Structured parent updates', color: 'text-[#059669] bg-[#ECFDF5]' },
    { icon: Globe2, label: 'Worldwide Online', sub: 'Ethiopia & global diaspora', color: 'text-[#0B1535] bg-[#EEF2FF]' },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
            Vetted Private Tutoring · የአስጠኚ አገልግሎት
          </span>

          <h1 className="mt-6 max-w-4xl text-[clamp(2.4rem,5.4vw,4.35rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#0B1535]">
            1-on-1 tutoring in Addis Ababa &amp;{' '}
            <span className="bg-gradient-to-r from-[#1D4ED8] via-[#0B1535] to-[#059669] bg-clip-text text-transparent">
              online worldwide.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Matched within 48 hours with verified home tutors across Addis Ababa sub-cities or live interactive online specialists for Ethiopian students across Ethiopia and abroad in any country worldwide.
          </p>

          {/* AGENTS.md Rule 3 & 5: Tutoring uses ONLY Tutoring Hotline & Tutoring Telegram */}
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={`tel:${site.tutoring.phone1}`}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0B1535] px-6 text-sm font-semibold text-white shadow-lg shadow-[#0B1535]/15 transition-all hover:bg-[#1D4ED8]"
            >
              <Phone className="h-4 w-4 text-[#F59E0B]" />
              <span>Call {site.tutoring.phone1Display}</span>
            </a>
            <a
              href={site.tutoring.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#CBD5E1] bg-white/90 px-6 text-sm font-semibold text-[#0B1535] backdrop-blur-sm transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <Send className="h-4 w-4 text-[#F59E0B]" />
              <span>{site.tutoring.handle}</span>
            </a>
            <a
              href={site.portal}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-[#1D4ED8] hover:underline"
            >
              <span>Web App</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-12 grid w-full max-w-5xl grid-cols-2 divide-x divide-y divide-[#E2E8F0] overflow-hidden rounded-2xl border border-[#1D4ED8]/15 bg-white/90 text-left shadow-sm backdrop-blur-md md:grid-cols-4 md:divide-y-0">
            {trustPillars.map((item) => {
              const IconComp = item.icon;
              return (
                <div key={item.label} className="p-5">
                  <div className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${item.color}`}>
                    <IconComp className="h-4 w-4" />
                  </div>
                  <div className="mt-2.5 text-sm font-bold text-[#0B1535]">{item.label}</div>
                  <div className="text-xs text-[#64748B]">{item.sub}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bilingual Amharic Feature Strip */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[#1D4ED8]/25 bg-[#0B1535] p-6 text-white shadow-xl sm:p-9">
            <AmbientVideoLayer opacityClass="opacity-40" />
            <div
              aria-hidden
              className="pointer-events-none absolute -top-20 -right-12 h-64 w-64 rounded-full bg-[#1D4ED8]/30 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-16 left-1/3 h-48 w-64 rounded-full bg-[#F59E0B]/18 blur-3xl"
            />

            <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-[#F59E0B] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
                  ፈጣን አስጠኚ ማገናኛ · አዲስ አበባ እና ኦንላይን በዓለም ዙሪያ
                </span>
                <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                  የታመኑ እና ብቁ የቤት አስጠኚዎች ይፈልጋሉ?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                  ከኬጂ እስከ 12ኛ ክፍል፣ ብሔራዊ ፈተናዎች፣ ካምብሪጅ (IGCSE/A-Levels) እና SAT/IELTS በአዲስ አበባ ባሉበት ቦታ ድረስ እንዲሁም በየትኛውም የዓለም ክፍል በኦንላይን ብቁ አስጠኚዎችን በ48 ሰዓት ውስጥ እናቀርባለን።
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`tel:${site.tutoring.phone1}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0B1535] shadow-md transition-all hover:bg-[#F59E0B]"
                >
                  <Phone className="h-4 w-4 text-[#1D4ED8]" />
                  <span>ደውለው ያስመዝግቡ</span>
                </a>
                <a
                  href={site.tutoring.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#F59E0B] hover:bg-white/20"
                >
                  <Send className="h-4 w-4 text-[#F59E0B]" />
                  <span>በቴሌግራም ያናግሩን</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Grid (2x2 balanced) */}
      <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1D4ED8]/20 bg-[#EFF6FF] px-3.5 py-1 font-mono text-[11px] font-semibold text-[#1D4ED8] uppercase">
              Tutoring Programs
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B1535] sm:text-4xl">
              Tailored instruction for every grade and syllabus.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {programs.map((p) => {
              const IconComponent = p.icon;
              const topBar =
                p.accent === 'amber'
                  ? 'bg-[#F59E0B]'
                  : p.accent === 'emerald'
                    ? 'bg-[#059669]'
                    : p.accent === 'sapphire'
                      ? 'bg-[#0B1535]'
                      : 'bg-[#1D4ED8]';
              const iconBox =
                p.accent === 'amber'
                  ? 'bg-[#FFFBEB] text-[#D97706] border-[#F59E0B]/25'
                  : p.accent === 'emerald'
                    ? 'bg-[#ECFDF5] text-[#059669] border-[#059669]/20'
                    : p.accent === 'sapphire'
                      ? 'bg-[#EEF2FF] text-[#0B1535] border-[#0B1535]/20'
                      : 'bg-[#EFF6FF] text-[#1D4ED8] border-[#1D4ED8]/20';

              return (
                <div
                  key={p.title}
                  className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                    p.popular
                      ? 'border-[#F59E0B] shadow-[0_14px_34px_-18px_rgba(245,158,11,0.35)]'
                      : 'border-[#E2E8F0] hover:border-[#1D4ED8]/35'
                  }`}
                >
                  <div className={`absolute inset-x-0 top-0 h-1 ${topBar}`} />
                  <div>
                    <div className="flex items-center justify-between pt-1">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-xl border ${iconBox}`}>
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <div className="flex items-center gap-2">
                        {p.popular && (
                          <span className="rounded-full bg-[#F59E0B] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0B1535] uppercase">
                            Most Popular
                          </span>
                        )}
                        <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#475569]">
                          {p.badge}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-[#0B1535]">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">{p.desc}</p>

                    <ul className="mt-5 space-y-2 border-t border-[#E2E8F0] pt-4">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-xs text-[#334155] sm:text-sm">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* AGENTS.md Rule 3: Never attach Scholarship Google Form to Tutoring buttons */}
                  <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#E2E8F0] pt-4">
                    <a
                      href={`tel:${site.tutoring.phone1}`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0B1535] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#F59E0B]" />
                      <span>Call to Book</span>
                    </a>
                    <a
                      href={site.tutoring.telegram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#0B1535] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                    >
                      <Send className="h-3.5 w-3.5 text-[#F59E0B]" />
                      <span>Telegram Inquiry</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/30 bg-[#FFFBEB] px-3.5 py-1 font-mono text-[11px] font-semibold text-[#B45309] uppercase">
              Matching Workflow
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B1535] sm:text-4xl">
              From inquiry to matched specialist in 48 hours.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: '01',
                title: 'Request & Assessment',
                desc: 'Call or message us with your grade level, subjects, and home or online preference.',
                bar: 'bg-[#1D4ED8]',
                num: 'text-[#1D4ED8]',
              },
              {
                step: '02',
                title: '48-Hour Match',
                desc: 'We select a background-checked specialist suited to your curriculum and learning pace.',
                bar: 'bg-[#F59E0B]',
                num: 'text-[#D97706]',
              },
              {
                step: '03',
                title: 'Structured Sessions',
                desc: 'In-person lessons across Addis Ababa or live interactive online sessions worldwide.',
                bar: 'bg-[#059669]',
                num: 'text-[#059669]',
              },
              {
                step: '04',
                title: 'Weekly Reports',
                desc: 'Regular parent updates on attendance, mock scores, and next milestones.',
                bar: 'bg-[#0B1535]',
                num: 'text-[#0B1535]',
              },
            ].map((s) => (
              <div
                key={s.step}
                className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-all hover:-translate-y-1 hover:border-[#1D4ED8]/35 hover:bg-white hover:shadow-md"
              >
                <div className={`absolute inset-x-0 top-0 h-1 ${s.bar}`} />
                <span className={`font-mono text-sm font-bold ${s.num}`}>{s.step}</span>
                <h3 className="mt-4 text-lg font-bold text-[#0B1535]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#1D4ED8]/20 bg-[#EFF6FF]/70 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1D4ED8]/20 bg-white text-[#1D4ED8]">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#0B1535]">
                  Applying to Teach with Eagle or Onboarding as a Tutor?
                </h3>
                <p className="mt-1 text-sm text-[#475569]">
                  Read our Universal Teaching Standards, 15-hour Tutor Academy Curriculum, Demo Rubric, Session Templates, and Family &amp; Learner Guide.
                </p>
              </div>
            </div>
            <Link
              href="/resources"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0B1535] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <span>Eagle Tutor Academy &amp; Resources</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#FBBF24]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#1D4ED8]/15 bg-white p-8 text-center shadow-sm sm:p-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3.5 py-1 font-mono text-[11px] font-semibold text-[#059669] uppercase">
              Geographic Coverage
            </span>
            <h2 className="mt-4 text-2xl font-bold text-[#0B1535] sm:text-3xl">
              In-Person in Addis Ababa &amp; Online Across Every Country
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[#475569] sm:text-base">
              Our tutors visit homes across Addis Ababa sub-cities or teach Ethiopian students live online anywhere worldwide.
            </p>
            <div className="mx-auto mt-7 flex max-w-4xl flex-wrap justify-center gap-2.5">
              {neighborhoods.map((n, i) => {
                const isOnline = i === neighborhoods.length - 1;
                return (
                  <span
                    key={n}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold ${
                      isOnline
                        ? 'border-[#059669]/30 bg-[#ECFDF5] text-[#047857]'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0B1535]'
                    }`}
                  >
                    <MapPin
                      className={`h-3.5 w-3.5 ${isOnline ? 'text-[#059669]' : 'text-[#F59E0B]'}`}
                    />
                    {n}
                  </span>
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
              Tutoring Questions Answered
            </h2>
          </div>
          <FAQ questions={tutoringFaqs} />
        </div>
      </section>
    </>
  );
}
