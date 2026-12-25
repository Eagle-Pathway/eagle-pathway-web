import type { Metadata } from 'next';
import { ShieldCheck, Lock, Trash2, Mail, Phone, Send, MapPin } from 'lucide-react';
import { site } from '../content/site';

export const metadata: Metadata = {
  title: 'Privacy Policy | Eagle Pathway',
  description:
    'Official Privacy Policy for Eagle Pathway mobile app and website. Learn how we collect, use, protect, and handle account deletion for your data.',
  alternates: {
    canonical: `${site.url}/privacy`,
  },
};

export default function PrivacyPage() {
  const sections = [
    {
      num: '01',
      title: 'Introduction',
      accent: 'blue',
      body: (
        <>
          <p>
            EaglePathway Education respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website at <strong>{site.url}</strong>, our mobile application (&quot;Eagle Pathway App&quot;), and our educational, tutoring, and scholarship advisory services.
          </p>
          <p className="mt-3">
            By accessing or using our platform, mobile app, or services, you agree to the collection and use of information in accordance with this policy.
          </p>
        </>
      ),
    },
    {
      num: '02',
      title: 'Information We Collect',
      accent: 'blue',
      body: (
        <>
          <p>We collect personal information voluntarily provided when registering an account or engaging with our services:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li><strong>Personal Identification Data:</strong> Full Name, Email Address, Phone Number, and Physical Location / Address.</li>
            <li><strong>Academic &amp; Application Data:</strong> Educational background, grade/degree level, target universities, scholarship goals, test scores (SAT/IELTS), and Statement of Purpose drafts.</li>
            <li><strong>Parent &amp; Guardian Information:</strong> Parent name and contact details for learners under 18 years of age.</li>
            <li><strong>Technical &amp; App Usage Data:</strong> Device model, OS version, usage statistics, and IP address for stability and diagnostic troubleshooting.</li>
          </ul>
        </>
      ),
    },
    {
      num: '03',
      title: 'How We Use Your Information',
      accent: 'amber',
      body: (
        <ul className="list-disc space-y-2 pl-5">
          <li>Create, authenticate, and manage your student or parent account.</li>
          <li>Match students with verified 1-on-1 tutors based on subject, grade level, and location or online schedule.</li>
          <li>Provide university application review, scholarship shortlisting, and milestone tracking.</li>
          <li>Deliver lesson schedules, progress updates, and notification alerts.</li>
          <li>Maintain platform security, prevent abuse, and improve stability.</li>
        </ul>
      ),
    },
    {
      num: '04',
      title: 'Data Sharing & Third Parties',
      accent: 'emerald',
      body: (
        <>
          <div className="mb-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-sm font-semibold text-emerald-950">
            We do not sell, rent, or trade your personal information to third parties or advertisers.
          </div>
          <p>Data may be shared only under limited operational necessity:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li><strong>Assigned Tutors &amp; Advisors:</strong> Necessary academic profile details required to conduct sessions.</li>
            <li><strong>Service Providers:</strong> Trusted cloud hosting and messaging providers operating under confidentiality obligations.</li>
            <li><strong>Legal Requirements:</strong> Disclosures strictly required by law or court order.</li>
          </ul>
        </>
      ),
    },
    {
      num: '05',
      title: 'Data Security & Encryption',
      accent: 'emerald',
      body: (
        <div className="rounded-xl border border-blue-200/80 bg-blue-50/60 p-4 text-slate-700">
          All data transmitted between the Eagle Pathway app and our servers is encrypted in transit using industry-standard <strong>HTTPS / TLS 1.3 encryption</strong>. Access is restricted to authorized operational personnel and verified advisors.
        </div>
      ),
    },
    {
      num: '06',
      title: 'Account Deletion & Data Retention',
      accent: 'amber',
      body: (
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>In-App Deletion:</strong> Open the Eagle Pathway Mobile App, navigate to{' '}
            <strong>Settings &rarr; Delete Account</strong>, and confirm deletion.
          </li>
          <li>
            <strong>Email Request:</strong> Send an account deletion request to{' '}
            <a href={`mailto:${site.email}`} className="font-semibold text-[#1A2B5F] underline">
              {site.email}
            </a>
            . Account data is removed within 7 working days.
          </li>
        </ul>
      ),
    },
    {
      num: '07',
      title: "Children's Privacy",
      accent: 'blue',
      body: (
        <p>
          For learners under 18 years of age, account creation and tutoring enrollment require parent or legal guardian consent and oversight.
        </p>
      ),
    },
    {
      num: '08',
      title: 'Changes to This Policy',
      accent: 'blue',
      body: (
        <p>
          We may update this Privacy Policy periodically to reflect operational improvements or regulatory standards, updating the effective date on this page.
        </p>
      ),
    },
    {
      num: '09',
      title: 'Contact Us',
      accent: 'amber',
      body: (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5">
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold text-slate-500 uppercase">
              <MapPin className="h-3.5 w-3.5 text-[#1A2B5F]" />
              Organization &amp; Office
            </div>
            <div className="mt-1 font-semibold text-[#0F1D45]">EaglePathway Education</div>
            <div className="mt-0.5 text-xs text-slate-600">{site.location}</div>
          </div>

          <a
            href={`mailto:${site.email}`}
            className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
          >
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold text-slate-500 uppercase">
              <Mail className="h-3.5 w-3.5 text-[#1A2B5F]" />
              Email
            </div>
            <div className="mt-1 font-semibold text-[#1A2B5F] underline">{site.email}</div>
          </a>

          <a
            href={`tel:${site.phone}`}
            className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 transition-colors hover:border-amber-300 hover:bg-amber-50/40"
          >
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold text-slate-500 uppercase">
              <Phone className="h-3.5 w-3.5 text-amber-600" />
              Phone
            </div>
            <div className="mt-1 font-semibold text-[#1A2B5F] underline">{site.phone}</div>
          </a>

          <a
            href={site.tutoring.telegram}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 transition-colors hover:border-emerald-300 hover:bg-emerald-50/40"
          >
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold text-slate-500 uppercase">
              <Send className="h-3.5 w-3.5 text-emerald-600" />
              Telegram Support
            </div>
            <div className="mt-1 font-semibold text-[#1A2B5F] underline">{site.tutoring.handle}</div>
          </a>
        </div>
      ),
    },
  ];

  const badgeColors: Record<string, string> = {
    blue: 'bg-blue-50 text-[#1A2B5F] border-blue-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  };

  return (
    <>
      {/* Atmospheric Navy Privacy Hero */}
      <section className="relative overflow-hidden bg-[#0F1D45] py-16 text-white lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 25%, rgba(16, 185, 129, 0.35), transparent 45%), radial-gradient(circle at 82% 20%, rgba(59, 130, 246, 0.45), transparent 45%), radial-gradient(circle at 50% 90%, rgba(245, 158, 11, 0.25), transparent 45%)',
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

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-400/15 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
            <ShieldCheck className="h-3.5 w-3.5" />
            Legal &amp; Data Protection
          </span>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 font-mono text-xs text-slate-300">
            Last Updated: August 2026 · Effective Immediately · EaglePathway Education
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-emerald-200">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
              Zero Data Selling
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-sky-200">
              <Lock className="h-3.5 w-3.5 text-sky-300" />
              HTTPS / TLS 1.3 Encrypted
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-amber-200">
              <Trash2 className="h-3.5 w-3.5 text-amber-300" />
              In-App &amp; 7-Day Email Deletion
            </span>
          </div>
        </div>
      </section>

      {/* Policy Clauses */}
      <section className="bg-[#F8FAFC] py-14 lg:py-20">
        <div className="mx-auto max-w-4xl space-y-5 px-4 sm:px-6 lg:px-8">
          {sections.map((sec) => (
            <div
              key={sec.num}
              className="grid gap-4 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-7 md:grid-cols-12"
            >
              <div className="md:col-span-4">
                <span
                  className={`inline-flex items-center rounded-lg border px-2.5 py-0.5 font-mono text-xs font-bold ${badgeColors[sec.accent]}`}
                >
                  {sec.num}
                </span>
                <h2 className="mt-2.5 text-lg font-bold text-[#0F1D45]">{sec.title}</h2>
              </div>
              <div className="text-sm leading-relaxed text-slate-600 md:col-span-8">
                {sec.body}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
