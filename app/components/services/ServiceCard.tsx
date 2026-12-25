import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface ServiceCardProps {
  icon: string | React.ReactNode;
  title: string;
  description: string;
  includes: string[];
  bestFor?: string;
  ctaText?: string;
  ctaLink?: string;
  index?: string;
}

export default function ServiceCard({
  icon,
  title,
  description,
  includes,
  bestFor,
  ctaText = 'Book Consultation',
  ctaLink = 'https://forms.gle/NL2oB6mHHUscnZo9A',
  index,
}: ServiceCardProps) {
  const isInternal = ctaLink.startsWith('/');
  const numericIndex = index ? Number.parseInt(index, 10) : 1;
  const accentVariants = [
    {
      iconBg: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#1D4ED8]/20',
      badge: 'text-[#1D4ED8] bg-[#EFF6FF]',
      topBar: 'from-[#1D4ED8] to-[#0B1535]',
    },
    {
      iconBg: 'bg-[#FFFBEB] text-[#D97706] border-[#F59E0B]/25',
      badge: 'text-[#B45309] bg-[#FFFBEB]',
      topBar: 'from-[#F59E0B] to-[#D97706]',
    },
    {
      iconBg: 'bg-[#ECFDF5] text-[#059669] border-[#059669]/20',
      badge: 'text-[#047857] bg-[#ECFDF5]',
      topBar: 'from-[#059669] to-[#1D4ED8]',
    },
  ];
  const accent = accentVariants[(Number.isNaN(numericIndex) ? 0 : numericIndex - 1) % accentVariants.length];

  return (
    <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1D4ED8]/35 hover:shadow-[0_18px_40px_-18px_rgba(11,21,53,0.18)]">
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent.topBar} opacity-75 transition-opacity group-hover:opacity-100`}
      />

      <div>
        <div className="flex items-center justify-between pt-1">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${accent.iconBg}`}
          >
            {icon}
          </div>
          {index && (
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold tabular-nums ${accent.badge}`}
            >
              {index}
            </span>
          )}
        </div>

        <h3 className="mt-5 text-lg font-bold tracking-tight text-[#0B1535] transition-colors group-hover:text-[#1D4ED8]">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">{description}</p>

        <div className="mt-5 border-t border-[#E2E8F0] pt-4">
          <span className="font-mono text-[10px] font-semibold tracking-wider text-[#64748B] uppercase">
            Included deliverables
          </span>
          <ul className="mt-2.5 space-y-2">
            {includes.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-[#334155]">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#059669]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 space-y-3 border-t border-[#E2E8F0] pt-4">
        {bestFor && (
          <div className="rounded-xl bg-[#F8FAFC] px-3 py-2 text-xs text-[#475569]">
            <span className="font-semibold text-[#0B1535]">Best for:</span> {bestFor}
          </div>
        )}

        {isInternal ? (
          <Link
            href={ctaLink}
            className="inline-flex w-full items-center justify-between rounded-xl bg-[#0B1535] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#1D4ED8]"
          >
            <span>{ctaText}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#F59E0B]" />
          </Link>
        ) : (
          <a
            href={ctaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-between rounded-xl bg-[#0B1535] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#1D4ED8]"
          >
            <span>{ctaText}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#F59E0B]" />
          </a>
        )}
      </div>
    </div>
  );
}
