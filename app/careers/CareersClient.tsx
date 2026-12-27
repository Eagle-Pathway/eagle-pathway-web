'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Briefcase, Lock, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { Career, isCareerOpen } from './careersData';

interface Props {
  initialCareers: Career[];
}

export default function CareersClient({ initialCareers }: Props) {
  const [careers] = useState<Career[]>(initialCareers);

  return (
    <>
      {/* Atmospheric Navy Careers Hero */}
      <section className="relative overflow-hidden bg-[#0F1D45] py-16 text-white lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 20%, rgba(245, 158, 11, 0.35), transparent 45%), radial-gradient(circle at 82% 20%, rgba(59, 130, 246, 0.45), transparent 45%), radial-gradient(circle at 50% 90%, rgba(16, 185, 129, 0.25), transparent 45%)',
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

        <div className="relative mx-auto max-w-[1060px] px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/15 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-amber-300 uppercase">
            <Briefcase className="h-3.5 w-3.5" />
            Careers at Eagle Pathway
          </span>

          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Build the platform behind{' '}
            <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-sky-300 bg-clip-text text-transparent">
              Africa&apos;s global scholars.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            We guide ambitious students from local classrooms to international universities. Pick a role below to inspect responsibilities and apply.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-sky-200">
              <MapPin className="h-3.5 w-3.5 text-sky-300" />
              Addis Ababa &amp; Remote Worldwide
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
              Mission-Driven EdTech Team
            </span>
          </div>
        </div>
      </section>

      {/* Open Roles List */}
      <section className="bg-[#F8FAFC] py-14 lg:py-20">
        <div className="mx-auto max-w-[1060px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-blue-200/80 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#1A2B5F]">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-[#0F1D45]">
                  Applying for a Tutoring Position?
                </h2>
                <p className="mt-0.5 text-xs text-slate-600">
                  Review our Teaching Standards, 15-Hour Academy Curriculum, and Demo Evaluation Rubric before your demo lesson.
                </p>
              </div>
            </div>
            <Link
              href="/resources"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0F1D45] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1A2B5F]"
            >
              <span>Open Tutor Academy Hub</span>
              <ArrowRight className="h-3.5 w-3.5 text-amber-400" />
            </Link>
          </div>

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 font-mono text-xs font-bold text-amber-800 uppercase">
                {careers.length} {careers.length === 1 ? 'Open Role' : 'Open Roles'}
              </span>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1A2B5F] transition-colors hover:text-amber-600"
            >
              <span>General inquiries</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {careers.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-slate-200/90 bg-white px-6 py-16 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-200 bg-blue-50 text-[#1A2B5F]">
                <Briefcase className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#0F1D45]">
                No Open Positions at This Time
              </h3>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
                We are not actively hiring right now. Check back soon or follow our channels for upcoming openings.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0F1D45] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1A2B5F]"
              >
                <span>Contact Our Team</span>
                <ArrowRight className="h-3.5 w-3.5 text-amber-300" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3.5">
              {careers.map((job) => {
                const open = isCareerOpen(job);
                return (
                  <Link
                    key={job.id}
                    href={`/careers/${job.slug || job.id}`}
                    className="group flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all hover:border-blue-300 hover:shadow-md sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg font-bold text-[#0F1D45] transition-colors group-hover:text-[#1A2B5F]">
                          {job.title}
                        </h3>
                        {open ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 uppercase">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Open
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 font-mono text-[10px] font-bold text-red-700 uppercase">
                            <Lock className="h-3 w-3" /> Closed
                          </span>
                        )}
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-600">
                        <span className="rounded-md bg-blue-50 px-2 py-0.5 font-semibold text-[#1A2B5F]">
                          {job.department}
                        </span>
                        <span className="rounded-md bg-amber-50 px-2 py-0.5 font-semibold text-amber-800">
                          {job.employment_type}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <MapPin className="h-3 w-3" />
                          {job.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold ${
                          !open ? 'text-red-700' : 'text-slate-600'
                        }`}
                      >
                        <Clock className="h-3.5 w-3.5 text-amber-600" />
                        {!open ? 'Closed' : job.deadline ? `Apply by ${job.deadline}` : 'Open'}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-[#0F1D45] transition-all group-hover:border-[#0F1D45] group-hover:bg-[#0F1D45] group-hover:text-white">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
