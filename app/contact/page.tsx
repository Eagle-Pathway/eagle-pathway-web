import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Mail,
  MapPin,
  Phone,
  Send,
  ArrowUpRight,
  Globe2,
  GraduationCap,
  Clock,
  MessageSquare,
  BookOpen,
} from 'lucide-react';
import ContactForm from '../components/ContactForm';
import { site } from '../content/site';

export const metadata: Metadata = {
  title: 'Contact Us | Eagle Pathway — Addis Ababa, Ethiopia',
  description:
    'Contact Eagle Pathway for expert tutoring, SAT/IELTS preparation, and scholarship counseling in Addis Ababa, Ethiopia and online worldwide.',
  alternates: {
    canonical: `${site.url}/contact`,
  },
};

export default function ContactPage() {
  const contactJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Eagle Pathway',
    url: `${site.url}/contact`,
    mainEntity: {
      '@type': 'EducationalOrganization',
      name: site.name,
      email: site.email,
      telephone: site.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'City Square Mall, 7th Floor, Office No. 702',
        addressLocality: 'Addis Ababa',
        addressCountry: 'ET',
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />

      {/* Atmospheric Navy Contact Hero */}
      <section className="relative overflow-hidden bg-[#0F1D45] pt-16 pb-20 text-white lg:pt-24 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 20%, rgba(59, 130, 246, 0.45), transparent 45%), radial-gradient(circle at 85% 15%, rgba(245, 158, 11, 0.35), transparent 42%), radial-gradient(circle at 55% 90%, rgba(16, 185, 129, 0.25), transparent 45%)',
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
            <Clock className="h-3.5 w-3.5" />
            Contact Directory · Mon–Sun
          </span>

          <h1 className="mt-6 max-w-4xl text-[clamp(2.4rem,5.4vw,4.35rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-white">
            Speak with our advisory or{' '}
            <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-sky-300 bg-clip-text text-transparent">
              tutoring team.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Reach our dedicated scholarship desk for admissions &amp; 2027 intake packages, or call our Addis Ababa tutoring hotline for in-person &amp; worldwide online tutors.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <a
              href={`tel:${site.phoneEth}`}
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-amber-500 px-6 text-sm font-bold text-[#0F1D45] shadow-lg shadow-amber-500/20 transition-all hover:bg-amber-400"
            >
              <Phone className="h-4 w-4" />
              <span>Call {site.phoneEthDisplay}</span>
            </a>
            <a
              href={site.socials.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2.5 rounded-full border border-sky-300/35 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-sky-300 hover:bg-white/15"
            >
              <Send className="h-4 w-4 text-sky-300" />
              <span>Scholarship Desk {site.telegram.handle}</span>
            </a>
          </div>

          {/* Direct Contact Strip */}
          <div className="mt-12 grid w-full max-w-5xl grid-cols-1 divide-y divide-white/15 overflow-hidden rounded-2xl border border-white/15 bg-white/[0.07] text-left backdrop-blur-md md:grid-cols-3 md:divide-x md:divide-y-0">
            <a
              href={`mailto:${site.email}`}
              className="group p-5 transition-colors hover:bg-white/10"
            >
              <div className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-wider text-sky-300 uppercase">
                <Mail className="h-3.5 w-3.5" />
                Official Email
              </div>
              <div className="mt-2 text-sm font-bold text-white group-hover:text-sky-200">
                {site.email}
              </div>
            </a>
            <a
              href={`tel:${site.tutoring.phone1}`}
              className="group p-5 transition-colors hover:bg-white/10"
            >
              <div className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-wider text-amber-300 uppercase">
                <Phone className="h-3.5 w-3.5" />
                Tutoring Hotline
              </div>
              <div className="mt-2 text-sm font-bold text-white group-hover:text-amber-200">
                {site.tutoring.phone1Display}
              </div>
            </a>
            <a
              href={`tel:${site.phoneIntl}`}
              className="group p-5 transition-colors hover:bg-white/10"
            >
              <div className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-wider text-emerald-300 uppercase">
                <Globe2 className="h-3.5 w-3.5" />
                WhatsApp / International
              </div>
              <div className="mt-2 text-sm font-bold text-white group-hover:text-emerald-200">
                {site.phoneIntlDisplay}
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Main Contact Directory + Form */}
      <section className="bg-[#F8FAFC] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Directory */}
            <div className="space-y-5 lg:col-span-5">
              {/* Office Card */}
              <div className="rounded-2xl border border-slate-200/80 border-t-4 border-t-[#1A2B5F] bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1A2B5F] ring-1 ring-blue-100">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#1A2B5F] uppercase">
                      Addis Ababa Office
                    </span>
                    <h2 className="mt-2 text-lg font-bold text-[#0F1D45]">
                      In-Person &amp; Worldwide Online
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{site.location}</p>
                    <p className="mt-2 text-xs font-medium text-emerald-700">
                      Home tutoring across Addis Ababa sub-cities &amp; live online tutoring in any country worldwide.
                    </p>
                  </div>
                </div>
              </div>

              {/* Channel Separation Card */}
              <div className="rounded-2xl border border-slate-200/80 border-t-4 border-t-amber-500 bg-white p-6 shadow-sm">
                <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-700 uppercase">
                  Channel Separation
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#0F1D45]">Dedicated Telegram Desks</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Message the right desk directly for faster guidance and placement routing.
                </p>

                <div className="mt-4 grid gap-3 text-sm">
                  <a
                    href={site.tutoring.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-emerald-200/80 bg-emerald-50/50 px-4 py-3.5 transition-all hover:border-emerald-400 hover:bg-emerald-50"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                        <GraduationCap className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-[11px] font-semibold text-emerald-800 uppercase">
                          Tutoring Desk
                        </div>
                        <div className="font-bold text-[#0F1D45]">{site.tutoring.handle}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-emerald-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <a
                    href={site.telegram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-blue-200/80 bg-blue-50/50 px-4 py-3.5 transition-all hover:border-blue-400 hover:bg-blue-50"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-[#1A2B5F]">
                        <Send className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-[11px] font-semibold text-[#1A2B5F] uppercase">
                          Scholarships &amp; Admissions
                        </div>
                        <div className="font-bold text-[#0F1D45]">{site.telegram.handle}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#1A2B5F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <Link
                    href="/resources"
                    className="group flex items-center justify-between rounded-xl border border-amber-200/80 bg-amber-50/50 px-4 py-3.5 transition-all hover:border-amber-400 hover:bg-amber-50"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                        <BookOpen className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-[11px] font-semibold text-amber-800 uppercase">
                          Tutor Onboarding
                        </div>
                        <div className="font-bold text-[#0F1D45]">Academy &amp; Standards</div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-amber-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>

              {/* Official Socials Card */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                <span className="font-mono text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                  Official Community Channels
                </span>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {[
                    { label: 'Telegram', href: site.socials.telegram },
                    { label: 'Facebook', href: site.socials.facebook },
                    { label: 'Instagram', href: site.socials.instagram },
                    { label: 'YouTube', href: site.socials.youtube },
                    { label: 'TikTok', href: site.socials.tiktok },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-[#0F1D45] transition-colors hover:border-[#1A2B5F] hover:bg-[#0F1D45] hover:text-white"
                    >
                      {s.label}
                      <ArrowUpRight className="h-3 w-3 opacity-70" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm">
                <div className="relative overflow-hidden bg-[#0F1D45] px-6 py-6 text-white sm:px-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-40"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle at 90% 20%, rgba(245, 158, 11, 0.45), transparent 50%), radial-gradient(circle at 10% 80%, rgba(59, 130, 246, 0.4), transparent 50%)',
                    }}
                  />
                  <div className="relative flex items-center justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/15 px-3 py-0.5 font-mono text-[10px] font-semibold text-amber-300 uppercase">
                        <MessageSquare className="h-3 w-3" />
                        Direct Message
                      </span>
                      <h2 className="mt-2 text-2xl font-bold text-white">Send an Inquiry</h2>
                      <p className="mt-1 text-sm text-slate-300">
                        Share your academic goals, tutoring needs, or application questions below.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 sm:p-6 [&_div.consult-card]:border-0 [&_div.consult-card]:p-2 [&_div.consult-card]:shadow-none sm:[&_div.consult-card]:p-4">
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
