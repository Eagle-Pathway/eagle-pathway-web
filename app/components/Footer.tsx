import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Heart, MapPin } from 'lucide-react';
import { site } from '@/app/content/site';
import AppButtons from './AppButtons';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#1E3A8A]/50 bg-[#0B1535] text-slate-300">
      {/* Top gradient accent hairline */}
      <div
        aria-hidden
        className="h-1 w-full bg-gradient-to-r from-[#1D4ED8] via-[#F59E0B] to-[#059669]"
      />
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_12%_15%,rgba(29,78,216,0.22),transparent_65%),radial-gradient(ellipse_45%_50%_at_90%_85%,rgba(245,158,11,0.12),transparent_65%)]"
      />

      <div className="relative mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/brand/logo-glass-vinyl-no-global.svg"
                alt="Eagle Pathway"
                width={120}
                height={48}
                className="h-10 w-auto object-contain"
                priority
                unoptimized
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Academic tutoring across Addis Ababa and worldwide online, paired with expert university admissions and scholarship mentorship for Ethiopian students.
            </p>
            <div className="mt-5 rounded-xl border border-white/12 bg-white/5 p-4 text-xs backdrop-blur-xs">
              <div className="flex items-center gap-1.5 font-mono font-semibold text-[#FBBF24] uppercase">
                <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
                <span>Addis Ababa Office</span>
              </div>
              <p className="mt-1.5 leading-relaxed text-slate-300">
                {site.address.building}, {site.address.floor}, {site.address.office}
                <br />
                {site.address.city}, {site.address.country}
              </p>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] font-semibold tracking-wider text-white uppercase">
              Company
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-[#FBBF24]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-[#FBBF24]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-[#FBBF24]">
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="https://forms.gle/NL2oB6mHHUscnZo9A"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#FBBF24]"
                >
                  Apply with Us
                  <ArrowUpRight className="h-3 w-3 text-slate-400" />
                </a>
              </li>
              <li>
                <Link href="/privacy" className="transition-colors hover:text-[#FBBF24]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition-colors hover:text-[#FBBF24]">
                  Terms &amp; Policy
                </Link>
              </li>
              <li>
                <a
                  href={site.telegram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#FBBF24]"
                >
                  Telegram Community
                </a>
              </li>
              <li>
                <Link href="/resources" className="transition-colors hover:text-[#FBBF24]">
                  Resources
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs & Portal Links */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] font-semibold tracking-wider text-white uppercase">
              Programs &amp; Portal
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={site.portal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#38BDF8] hover:text-[#7DD3FC] hover:underline"
                >
                  Student &amp; Parent Web App
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://forms.gle/Fpcrq4bimki647M16"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#FBBF24]"
                >
                  Book Package (2027 Intake)
                </a>
              </li>
              <li>
                <Link href="/tutoring" className="transition-colors hover:text-[#FBBF24]">
                  Tutoring &amp; Tutors
                </Link>
              </li>
              <li>
                <Link href="/resources" className="transition-colors hover:text-[#FBBF24]">
                  Tutor Academy &amp; Resources
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition-colors hover:text-[#FBBF24]">
                  Services &amp; Scholarships
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="transition-colors hover:text-[#FBBF24]">
                  How it works
                </Link>
              </li>
              <li>
                <Link href="/results" className="transition-colors hover:text-[#FBBF24]">
                  Results
                </Link>
              </li>
              <li>
                <Link href="/careers" className="transition-colors hover:text-[#FBBF24]">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact & App */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] font-semibold tracking-wider text-white uppercase">
              Contact &amp; Channels
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="font-medium text-white transition-colors hover:text-[#FBBF24] hover:underline"
                >
                  {site.email}
                </a>
              </li>
              <li className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                <a href={`tel:${site.phoneEth}`} className="transition-colors hover:text-white">
                  {site.phoneEthDisplay}
                </a>
                <span className="text-slate-600">|</span>
                <a href={`tel:${site.phoneIntl}`} className="transition-colors hover:text-white">
                  {site.phoneIntlDisplay}
                </a>
              </li>
              <li className="text-xs text-slate-400">
                Tutoring TG:{' '}
                <a
                  href={site.tutoring.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-emerald-300 hover:underline"
                >
                  {site.tutoring.handle}
                </a>
              </li>
              <li className="text-xs text-slate-400">
                Scholarships TG:{' '}
                <a
                  href={site.telegram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#FBBF24] hover:underline"
                >
                  {site.telegram.handle}
                </a>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-2">
              {[
                { label: 'Facebook', href: site.socials.facebook, short: 'FB' },
                { label: 'Instagram', href: site.socials.instagram, short: 'IG' },
                { label: 'YouTube', href: site.socials.youtube, short: 'YT' },
                { label: 'TikTok', href: site.socials.tiktok, short: 'TT' },
                { label: 'Telegram', href: site.socials.telegram, short: 'TG' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/8 font-mono text-[10px] font-bold text-white transition-colors hover:border-[#F59E0B]/70 hover:bg-[#1D4ED8]/50"
                >
                  {s.short}
                </a>
              ))}
            </div>

            <div className="mt-5">
              <AppButtons variant="light" />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms &amp; Policy
            </Link>
            <span className="inline-flex items-center gap-1">
              Crafted with <Heart className="h-3.5 w-3.5 text-[#F59E0B]" /> by Eagle Pathway Tech
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
